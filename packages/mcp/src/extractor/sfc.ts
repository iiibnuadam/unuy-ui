import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { parse as parseSfc } from '@vue/compiler-sfc'
import { baseParse, NodeTypes, type RootNode, type TemplateChildNode } from '@vue/compiler-dom'
import type { ComponentMeta, EmitMeta, ModelMeta, PropMeta, SlotMeta, TypeAliasMeta } from '../types.js'
import { kebabCase } from '../utils.js'

export interface VueProgram {
  program: ts.Program
  checker: ts.TypeChecker
  srcDir: string
}

function genericPrelude(generic: string): string {
  return generic.split(',').map((part) => {
    const m = part.trim().match(/^(\w+)\s+extends\s+(.+?)(?:\s*=\s*(.+))?$/)
    if (m) return `type ${m[1]} = ${m[2]};\n`
    const name = part.trim().split('=')[0]!.trim()
    return /^\w+$/.test(name) ? `type ${name} = any;\n` : ''
  }).join('')
}

function compileVueToTs(fileName: string): { code: string; generic?: string; template?: string } {
  const source = fs.readFileSync(fileName, 'utf8')
  const { descriptor } = parseSfc(source, { filename: fileName })
  const generic = (descriptor.scriptSetup?.attrs?.generic as string | undefined)
    ?? (descriptor.scriptSetup as { generic?: string } | null)?.generic
  let code = generic ? genericPrelude(generic) : ''
  if (descriptor.script) code += descriptor.script.content + '\n'
  if (descriptor.scriptSetup) code += descriptor.scriptSetup.content + '\n'
  if (!/export\s+default/.test(code)) code += '\ndeclare const __default: any; export default __default;\n'
  return {
    code,
    generic,
    template: descriptor.template?.content,
  }
}

export function createVueProgram(srcDir: string, rootFiles: string[]): VueProgram {
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    allowNonTsExtensions: true,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    baseUrl: srcDir,
    paths: { '@/*': ['*'] },
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
    types: [],
  }

  const host = ts.createCompilerHost(options)
  delete (host as { getSourceFileByPath?: unknown }).getSourceFileByPath
  delete (host as { resolveModuleNameLiterals?: unknown }).resolveModuleNameLiterals

  const resolveSpec = (spec: string, containingFile: string): ts.ResolvedModule | undefined => {
    if (spec.endsWith('.vue')) {
      const p = path.resolve(path.dirname(containingFile), spec)
      if (fs.existsSync(p)) return { resolvedFileName: p, extension: ts.Extension.Ts } as ts.ResolvedModule
    }
    return ts.resolveModuleName(spec, containingFile, options, host).resolvedModule
  }

  host.resolveModuleNames = (names, containingFile) => names.map(n => resolveSpec(n, containingFile))
  const origGetSourceFile = host.getSourceFile.bind(host)
  host.getSourceFile = (fileName, languageVersionOrOptions, onError, shouldCreateNewSourceFile) => {
    if (fileName.endsWith('.vue')) {
      const target = typeof languageVersionOrOptions === 'object'
        ? languageVersionOrOptions.languageVersion
        : languageVersionOrOptions
      return ts.createSourceFile(fileName, compileVueToTs(fileName).code, target, true)
    }
    return origGetSourceFile(fileName, languageVersionOrOptions, onError, shouldCreateNewSourceFile)
  }

  const program = ts.createProgram(rootFiles, options, host)
  return { program, checker: program.getTypeChecker(), srcDir }
}

export function cleanTypeText(raw: string, optional = false): string {
  let s = raw.replace(/\s*\n\s*/g, ' ').replace(/import\("[^"]+"\)\./g, '').trim()
  if (optional && s.endsWith(' | undefined')) s = s.slice(0, -' | undefined'.length)
  return s
}

export function extractLiteralValues(type: ts.Type): (string | number | boolean)[] | undefined {
  const parts = type.isUnion() ? type.types : [type]
  const values: (string | number | boolean)[] = []
  for (const p of parts) {
    if (p.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)) continue
    if (p.flags & ts.TypeFlags.StringLiteral) values.push((p as ts.StringLiteralType).value)
    else if (p.flags & ts.TypeFlags.NumberLiteral) values.push((p as ts.NumberLiteralType).value)
    else if (p.flags & ts.TypeFlags.BooleanLiteral) values.push((p as ts.Type & { intrinsicName: string }).intrinsicName === 'true')
    else return undefined
  }
  const unique = [...new Set(values)]
  if (unique.length === 2 && unique.includes(true) && unique.includes(false)) return undefined
  return unique.length ? unique : undefined
}

function docOf(sym: ts.Symbol, checker: ts.TypeChecker): string | undefined {
  const text = ts.displayPartsToString(sym.getDocumentationComment(checker))
    .replace(/\n{2,}/g, '\n')
    .trim()
  return text || undefined
}

function nodeDoc(node: ts.Node): string | undefined {
  const ranges = ts.getLeadingCommentRanges(node.getFullText(), 0) ?? []
  const text = ranges
    .map(r => node.getFullText().slice(r.pos, r.end))
    .filter(t => t.startsWith('/**'))
    .map(t => t.replace(/^\/\*\*|\*\/$/g, '').split('\n').map(l => l.replace(/^\s*\* ?/, '')).join('\n').trim())
    .join('\n\n')
  return text || undefined
}

function objectLiteralToMap(obj: ts.ObjectLiteralExpression): Map<string, string> {
  const map = new Map<string, string>()
  for (const prop of obj.properties) {
    if (ts.isPropertyAssignment(prop)) {
      const key = ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name) ? prop.name.text : prop.name.getText()
      map.set(key, prop.initializer.getText().replace(/\s*\n\s*/g, ' '))
    }
  }
  return map
}

function extractProps(
  call: ts.CallExpression,
  checker: ts.TypeChecker,
  defaults: Map<string, string>,
): PropMeta[] {
  const typeArg = call.typeArguments?.[0]
  if (!typeArg) return []
  const type = checker.getTypeFromTypeNode(typeArg)
  const out: PropMeta[] = []
  for (const sym of type.getProperties()) {
    const decl = sym.valueDeclaration ?? sym.declarations?.[0]
    const pt = decl ? checker.getTypeOfSymbolAtLocation(sym, decl) : checker.getDeclaredTypeOfSymbol(sym)
    const optional = (sym.flags & ts.SymbolFlags.Optional) !== 0
    const name = sym.name
    const prop: PropMeta = {
      name,
      attr: kebabCase(name),
      type: cleanTypeText(checker.typeToString(pt, undefined, ts.TypeFormatFlags.NoTruncation), optional),
      optional,
    }
    const def = defaults.get(name)
    if (def !== undefined) prop.default = def
    const values = extractLiteralValues(pt)
    if (values) prop.values = values
    const doc = docOf(sym, checker)
    if (doc) prop.description = doc
    if (decl && decl.getSourceFile().fileName.includes('node_modules')) {
      const parent = decl.parent
      const owner = parent && ts.isInterfaceDeclaration(parent) ? parent.name.text : ''
      if (owner === 'PrimitiveProps' || owner === 'HTMLAttributes' || name === 'as' || name === 'asChild') {
        prop.inherited = true
      }
    }
    out.push(prop)
  }
  return out
}

function extractEmitsFromType(type: ts.Type, checker: ts.TypeChecker): EmitMeta[] {
  const out: EmitMeta[] = []
  for (const sig of type.getCallSignatures()) {
    const [first, ...rest] = sig.getParameters()
    if (!first) continue
    const firstType = checker.getTypeOfSymbolAtLocation(first, sig.declaration ?? type.symbol.valueDeclaration!)
    if (!(firstType.flags & ts.TypeFlags.StringLiteral)) continue
    const name = (firstType as ts.StringLiteralType).value
    const decl = sig.declaration
    const payload = rest.map((p) => {
      const pt = checker.getTypeOfSymbolAtLocation(p, decl!)
      const opt = (p.flags & ts.SymbolFlags.Optional) !== 0 || !!p.valueDeclaration?.getChildren().some(c => c.kind === ts.SyntaxKind.QuestionToken)
      return `${p.name}${opt ? '?' : ''}: ${cleanTypeText(checker.typeToString(pt), opt)}`
    })
    const emit: EmitMeta = { name, listener: `@${kebabCase(name)}`, payload }
    if (decl) {
      const doc = nodeDoc(decl)
      if (doc) emit.description = doc
    }
    out.push(emit)
  }
  for (const sym of type.getProperties()) {
    const decl = sym.valueDeclaration ?? sym.declarations?.[0]
    if (!decl) continue
    const pt = checker.getTypeOfSymbolAtLocation(sym, decl)
    const emit: EmitMeta = { name: sym.name, listener: `@${kebabCase(sym.name)}`, payload: [] }
    if (checker.isTupleType(pt)) {
      const elemTypes = checker.getTypeArguments(pt as ts.TypeReference)
      const declType = (decl as ts.PropertySignature).type
      const elemNodes = declType && ts.isTupleTypeNode(declType) ? declType.elements : []
      emit.payload = elemTypes.map((et, i) => {
        const node = elemNodes[i]
        const resolved = cleanTypeText(checker.typeToString(et), !!(node && ts.isNamedTupleMember(node) && node.questionToken))
        const syntactic = node && (ts.isNamedTupleMember(node) || ts.isTupleTypeNode(node.parent)) && 'type' in node && node.type
          ? node.type.getText()
          : undefined
        const typeText = resolved === 'any' && syntactic && /^[A-Z]\w*(?:\[\])?$/.test(syntactic) ? syntactic : resolved
        if (node && ts.isNamedTupleMember(node)) {
          const opt = !!node.questionToken
          return `${node.name.getText()}${opt ? '?' : ''}: ${typeText}`
        }
        return typeText
      })
    } else if (pt.getCallSignatures().length) {
      const sig = pt.getCallSignatures()[0]!
      emit.payload = sig.getParameters().map(p => `${p.name}: ${cleanTypeText(checker.typeToString(checker.getTypeOfSymbolAtLocation(p, decl)))}`)
    } else {
      continue
    }
    const doc = docOf(sym, checker)
    if (doc) emit.description = doc
    out.push(emit)
  }
  return out
}

function collectTemplateSlots(template: string | undefined): SlotMeta[] {
  if (!template) return []
  let ast: RootNode
  try {
    ast = baseParse(template)
  } catch {
    return []
  }
  const slots = new Map<string, SlotMeta>()
  const walk = (node: TemplateChildNode | RootNode) => {
    if (node.type === NodeTypes.ELEMENT) {
      if (node.tag === 'slot') {
        let name = 'default'
        const bindings: string[] = []
        for (const p of node.props) {
          if (p.type === NodeTypes.ATTRIBUTE && p.name === 'name' && p.value) {
            name = p.value.content
          } else if (p.type === NodeTypes.DIRECTIVE) {
            if (p.name === 'bind' && p.arg?.type === NodeTypes.SIMPLE_EXPRESSION) {
              if (p.arg.isStatic && p.arg.content === 'name' && p.exp?.type === NodeTypes.SIMPLE_EXPRESSION) name = `:${p.exp.content}`
              else if (p.exp?.type === NodeTypes.SIMPLE_EXPRESSION) bindings.push(`:${p.arg.content}="${p.exp.content}"`)
            } else if (p.name === 'bind' && !p.arg && p.exp?.type === NodeTypes.SIMPLE_EXPRESSION) {
              bindings.push(`v-bind="${p.exp.content}"`)
            }
          }
        }
        if (!slots.has(name)) {
          const slot: SlotMeta = { name }
          if (bindings.length) slot.props = bindings.join(' ')
          slots.set(name, slot)
        }
      }
      for (const child of node.children) walk(child)
    } else if (node.type === NodeTypes.ROOT || node.type === NodeTypes.FOR) {
      for (const child of node.children) walk(child)
    } else if (node.type === NodeTypes.IF) {
      for (const branch of node.branches) for (const child of branch.children) walk(child)
    } else if (node.type === NodeTypes.COMPOUND_EXPRESSION) {
      for (const child of node.children) {
        if (typeof child === 'object' && child !== null && 'type' in child) walk(child as TemplateChildNode)
      }
    }
  }
  walk(ast)
  return [...slots.values()]
}

export function extractSfc(
  sf: ts.SourceFile,
  checker: ts.TypeChecker,
  relPath: string,
  generic?: string,
  template?: string,
  exportName?: string,
): { component: ComponentMeta; types: TypeAliasMeta[] } {
  const componentName = exportName ?? path.basename(sf.fileName, '.vue')
  let props: PropMeta[] = []
  let emits: EmitMeta[] = []
  const models: ModelMeta[] = []
  const typedSlots = new Map<string, SlotMeta>()
  const types: TypeAliasMeta[] = []
  const modelNames = new Set<string>()

  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node)) {
      const callee = node.expression.getText(sf)
      if (callee === 'defineProps' || (callee === 'withDefaults' && node.arguments[0] && ts.isCallExpression(node.arguments[0]) && node.arguments[0].expression.getText(sf) === 'defineProps')) {
        const inner = callee === 'withDefaults' ? (node.arguments[0] as ts.CallExpression) : node
        const defaults = callee === 'withDefaults' && node.arguments[1] && ts.isObjectLiteralExpression(node.arguments[1])
          ? objectLiteralToMap(node.arguments[1])
          : new Map<string, string>()
        props = extractProps(inner, checker, defaults)
      } else if (callee === 'defineEmits') {
        const typeArg = node.typeArguments?.[0]
        if (typeArg) emits = extractEmitsFromType(checker.getTypeFromTypeNode(typeArg), checker)
      } else if (callee === 'defineModel') {
        const typeArg = node.typeArguments?.[0]
        const type = typeArg ? checker.getTypeFromTypeNode(typeArg) : checker.getAnyType()
        let name = 'modelValue'
        let optionsArg: ts.Expression | undefined = node.arguments[0]
        if (node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
          name = node.arguments[0].text
          optionsArg = node.arguments[1]
        }
        let def: string | undefined
        if (optionsArg && ts.isObjectLiteralExpression(optionsArg)) {
          def = objectLiteralToMap(optionsArg).get('default')
        }
        let doc: string | undefined
        let stmt: ts.Node = node
        while (stmt && !ts.isVariableStatement(stmt)) stmt = stmt.parent
        if (stmt && ts.isVariableStatement(stmt)) {
          const sym = checker.getSymbolAtLocation(stmt.declarationList.declarations[0]!.name)
          if (sym) doc = docOf(sym, checker)
          if (!doc) doc = nodeDoc(stmt)
        }
        const model: ModelMeta = {
          name,
          directive: name === 'modelValue' ? 'v-model' : `v-model:${kebabCase(name)}`,
          updateEvent: `update:${name}`,
          type: cleanTypeText(checker.typeToString(type), true),
        }
        if (def !== undefined) model.default = def
        if (doc) model.description = doc
        models.push(model)
        modelNames.add(name)
      } else if (callee === 'defineSlots') {
        const typeArg = node.typeArguments?.[0]
        if (typeArg) {
          const t = checker.getTypeFromTypeNode(typeArg)
          for (const sym of t.getProperties()) {
            const decl = sym.valueDeclaration ?? sym.declarations?.[0]
            const st = decl ? checker.getTypeOfSymbolAtLocation(sym, decl) : checker.getDeclaredTypeOfSymbol(sym)
            const sig = st.getCallSignatures()[0]
            const slot: SlotMeta = { name: sym.name }
            const firstParam = sig?.getParameters()[0]
            if (firstParam && sig?.declaration) {
              slot.props = cleanTypeText(checker.typeToString(checker.getTypeOfSymbolAtLocation(firstParam, sig.declaration)))
            }
            const doc = docOf(sym, checker)
            if (doc) slot.description = doc
            typedSlots.set(sym.name, slot)
          }
        }
      } else if (callee === 'useVModel' && node.arguments[1] && ts.isStringLiteral(node.arguments[1])) {
        const key = node.arguments[1].text
        if (!modelNames.has(key)) {
          const propsSym = sf.statements
            .filter(ts.isVariableStatement)
            .flatMap(s => [...s.declarationList.declarations])
            .find(d => ts.isIdentifier(d.name) && d.name.text === 'props')
          const propMeta = props.find(p => p.name === key)
          if (propMeta || propsSym) {
            const model: ModelMeta = {
              name: key,
              directive: key === 'modelValue' ? 'v-model' : `v-model:${kebabCase(key)}`,
              updateEvent: `update:${key}`,
              type: propMeta?.type ?? 'unknown',
            }
            if (propMeta?.description) model.description = propMeta.description
            models.push(model)
            modelNames.add(key)
          }
        }
      }
    }

    if ((ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) && node.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) {
      const name = node.name.text
      const def: TypeAliasMeta = {
        name,
        kind: ts.isInterfaceDeclaration(node) ? 'interface' : 'type',
        definition: node.getText(sf).replace(/\s*\n\s*/g, '\n'),
      }
      const doc = nodeDoc(node)
      if (doc) def.description = doc
      types.push(def)
    }

    node.forEachChild(visit)
  }
  visit(sf)

  const slots = collectTemplateSlots(template)
  for (const [name, typed] of typedSlots) {
    const idx = slots.findIndex(s => s.name === name)
    if (idx >= 0) slots[idx] = { ...slots[idx], ...typed }
    else slots.push(typed)
  }

  for (const e of emits) {
    if (!e.name.startsWith('update:')) continue
    const key = e.name.slice('update:'.length)
    if (modelNames.has(key)) continue
    const prop = props.find(p => p.name === key)
    if (!prop) continue
    const model: ModelMeta = {
      name: key,
      directive: key === 'modelValue' ? 'v-model' : `v-model:${kebabCase(key)}`,
      updateEvent: e.name,
      type: prop.type,
    }
    if (prop.description) model.description = prop.description
    models.push(model)
    modelNames.add(key)
  }

  const customEmits = emits.filter(e => !e.name.startsWith('update:') || !modelNames.has(e.name.slice('update:'.length)))

  const component: ComponentMeta = {
    name: componentName,
    tag: `Ui${componentName}`,
    file: relPath,
    props,
    models,
    emits: customEmits,
    slots,
  }
  if (generic) component.generic = generic
  return { component, types }
}

export function extractVueFile(vp: VueProgram, absFile: string, componentsRoot: string, exportName?: string) {
  const sf = vp.program.getSourceFile(absFile)
  if (!sf) throw new Error(`Source file not loaded: ${absFile}`)
  const { code: _code, generic, template } = compileVueToTs(absFile)
  const relPath = path.relative(componentsRoot, absFile).split(path.sep).join('/')
  return extractSfc(sf, vp.checker, relPath, generic, template, exportName)
}
