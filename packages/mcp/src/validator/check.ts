import { parse as parseSfc } from '@vue/compiler-sfc'
import { baseParse, NodeTypes, type AttributeNode, type DirectiveNode, type ElementNode, type RootNode, type TemplateChildNode } from '@vue/compiler-dom'
import type { Catalog, ComponentEntry, ComponentMeta, ValidationIssue, ValidationResult } from '../types.js'
import { closestMatch, normalizeComponentName, pascalCase } from '../utils.js'

const HTML_ATTRS = new Set([
  'accept', 'action', 'align', 'allow', 'alt', 'as', 'async', 'autocapitalize', 'autocomplete', 'autofocus', 'autoplay',
  'border', 'charset', 'checked', 'cite', 'cols', 'colspan', 'content', 'contenteditable', 'controls', 'crossorigin',
  'datetime', 'decoding', 'defer', 'dir', 'disabled', 'download', 'draggable', 'enctype', 'enterkeyhint', 'for', 'form',
  'height', 'hidden', 'high', 'href', 'hreflang', 'id', 'inert', 'inputmode', 'integrity', 'ismap', 'kind', 'label',
  'lang', 'list', 'loading', 'loop', 'low', 'max', 'maxlength', 'media', 'method', 'min', 'minlength', 'multiple',
  'muted', 'name', 'novalidate', 'open', 'optimum', 'pattern', 'placeholder', 'playsinline', 'popover', 'poster',
  'preload', 'readonly', 'rel', 'required', 'reversed', 'role', 'rows', 'rowspan', 'sandbox', 'scope', 'selected',
  'shape', 'size', 'sizes', 'span', 'spellcheck', 'src', 'srcdoc', 'srclang', 'srcset', 'start', 'step', 'style',
  'tabindex', 'target', 'title', 'translate', 'type', 'usemap', 'value', 'width', 'wrap',
  'class', 'key', 'ref', 'is', 'as-child',
])

const NATIVE_EVENTS = new Set([
  'click', 'dblclick', 'input', 'change', 'submit', 'reset', 'focus', 'blur', 'focusin', 'focusout',
  'keydown', 'keyup', 'keypress', 'mouseenter', 'mouseleave', 'mouseover', 'mouseout', 'mousemove',
  'mousedown', 'mouseup', 'contextmenu', 'scroll', 'resize', 'touchstart', 'touchend', 'touchmove',
  'drag', 'dragstart', 'dragend', 'dragover', 'dragleave', 'drop', 'wheel', 'copy', 'paste', 'cut',
  'select', 'toggle', 'animationend', 'transitionend', 'error', 'load',
])

const PROP_LIKE_ATTRS = new Set([
  'variant', 'size', 'loading', 'items', 'columns', 'data', 'options', 'fields', 'schema', 'rules',
  'pin', 'selectable', 'row-key', 'rowKey', 'total', 'manual', 'search-active', 'searchActive',
  'page-size', 'pageSize', 'page-size-options', 'pageSizeOptions', 'max-height', 'maxHeight',
  'empty-title', 'emptyTitle', 'empty-description', 'emptyDescription', 'initial-values', 'initialValues',
  'show-strength', 'showStrength', 'show-hints', 'showHints', 'max-files', 'maxFiles', 'row-class', 'rowClass',
  'current-path', 'currentPath', 'breadcrumbs', 'nav', 'actions', 'color', 'appearance',
])

const TAILWIND_PALETTE = /\b(?:bg|text|border|ring|fill|stroke|from|to|via|divide|outline|decoration|caret|accent)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}(?:\/\d+)?\b/g
const HEX_COLOR = /#[0-9a-fA-F]{3,8}\b/g
const FUNC_COLOR = /\b(?:oklch|oklab|rgb|rgba|hsl|hsla|color-mix)\(/g
const HEAVY_SHADOW = /\bshadow-(?:md|xl|2xl)\b/g
const GRADIENT = /\b(?:bg-gradient-to-[a-z]+|bg-linear-to-[a-z]+)\b/g
const GLASS = /\bbackdrop-blur(?:-[a-z0-9]+)?\b/g

interface LineMap {
  toFileLine: (templateLine: number) => number
}

function kebabToCamel(s: string): string {
  return s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase())
}

function resolveComponent(catalog: Catalog, rawTag: string): { entry: ComponentEntry; component: ComponentMeta } | undefined {
  let name = rawTag
  if (name.startsWith('ui-')) name = pascalCase(name.slice(3))
  else if (!name.startsWith('Ui') && !/^[A-Z]/.test(name)) return undefined
  const pascal = normalizeComponentName(name)
  for (const entry of catalog.entries) {
    const component = entry.components.find(c => c.name === pascal)
    if (component) return { entry, component }
  }
  return undefined
}

function hasAttr(props: (AttributeNode | DirectiveNode)[], name: string): boolean {
  const camel = kebabToCamel(name)
  return props.some((p) => {
    if (p.type === NodeTypes.ATTRIBUTE) return p.name === name || kebabToCamel(p.name) === camel
    if (p.type === NodeTypes.DIRECTIVE && p.name === 'bind' && p.arg?.type === NodeTypes.SIMPLE_EXPRESSION && p.arg.isStatic) {
      return p.arg.content === name || kebabToCamel(p.arg.content) === camel
    }
    return false
  })
}

function staticAttrValue(props: (AttributeNode | DirectiveNode)[], name: string): string | undefined {
  for (const p of props) {
    if (p.type === NodeTypes.ATTRIBUTE && (p.name === name || kebabToCamel(p.name) === kebabToCamel(name))) {
      return p.value?.content ?? ''
    }
    if (p.type === NodeTypes.DIRECTIVE && p.name === 'bind' && p.arg?.type === NodeTypes.SIMPLE_EXPRESSION) {
      const arg = kebabToCamel(p.arg.content)
      if (arg === kebabToCamel(name) && p.exp?.type === NodeTypes.SIMPLE_EXPRESSION) {
        const m = p.exp.content.match(/^['"](.*)['"]$/)
        if (m) return m[1]
      }
    }
  }
  return undefined
}

function elementText(el: ElementNode): string {
  let text = ''
  for (const c of el.children) {
    if (c.type === NodeTypes.TEXT) text += c.content
    else if (c.type === NodeTypes.INTERPOLATION) text += 'x'
    else if (c.type === NodeTypes.ELEMENT) text += elementText(c)
  }
  return text.trim()
}

function checkClasses(
  classValue: string,
  tag: string,
  loc: { line: number; column: number },
  push: (issue: ValidationIssue) => void,
) {
  const hex = classValue.match(HEX_COLOR)
  if (hex) {
    push({
      severity: 'error',
      rule: 'no-hex-colors',
      message: `Hardcoded hex color (${hex[0]}) on <${tag}>. Use UNUY tokens instead (bg-primary, text-muted-foreground, border-border, bg-success/15).`,
      line: loc.line,
      column: loc.column,
    })
  }
  const fn = classValue.match(FUNC_COLOR)
  if (fn) {
    push({
      severity: 'error',
      rule: 'no-arbitrary-colors',
      message: `Arbitrary color function (${fn[0]}…) on <${tag}>. Use UNUY semantic tokens from @unuy/tokens.`,
      line: loc.line,
      column: loc.column,
    })
  }
  const palette = classValue.match(TAILWIND_PALETTE)
  if (palette) {
    push({
      severity: 'warning',
      rule: 'prefer-semantic-tokens',
      message: `Raw Tailwind palette color (${palette[0]}) on <${tag}>. Prefer UNUY semantic tokens: bg-primary, bg-secondary, bg-muted, text-muted-foreground, bg-destructive, bg-success, bg-warning, bg-info.`,
      line: loc.line,
      column: loc.column,
    })
  }
  const shadow = classValue.match(HEAVY_SHADOW)
  if (shadow) {
    push({
      severity: 'warning',
      rule: 'shadow-rule',
      message: `${shadow[0]} on <${tag}>. UNUY design rules use only shadow-xs (controls), shadow-sm (cards), and shadow-lg (dialogs/popovers).`,
      line: loc.line,
      column: loc.column,
    })
  }
  const gradient = classValue.match(GRADIENT)
  if (gradient && !(/from-unu-900/.test(classValue) && /to-unu-700/.test(classValue))) {
    push({
      severity: 'warning',
      rule: 'no-gradients',
      message: `Gradient (${gradient[0]}) on <${tag}>. Gradients are only allowed on HeaderDetail, CTA banners, and the dashboard welcome banner (from-unu-900 to-unu-700).`,
      line: loc.line,
      column: loc.column,
    })
  }
  if (GLASS.test(classValue)) {
    GLASS.lastIndex = 0
    push({
      severity: 'warning',
      rule: 'no-glassmorphism',
      message: `backdrop-blur on <${tag}>. Glassmorphism is not part of the UNUY design system.`,
      line: loc.line,
      column: loc.column,
    })
  }
}

function checkComponentElement(
  catalog: Catalog,
  el: ElementNode,
  loc: { line: number; column: number },
  push: (issue: ValidationIssue) => void,
) {
  const found = resolveComponent(catalog, el.tag)
  if (!found) {
    if (el.tag.startsWith('Ui') || el.tag.startsWith('ui-')) {
      const norm = normalizeComponentName(el.tag)
      const allTags = catalog.entries.flatMap(e => e.components.map(c => c.name))
      const suggestion = closestMatch(norm, allTags, 4)
      push({
        severity: 'error',
        rule: 'unknown-component',
        message: `Unknown UNUY component <${el.tag}>.`,
        line: loc.line,
        column: loc.column,
        ...(suggestion ? { suggestion: `Did you mean <Ui${suggestion}>?` } : {}),
      })
    }
    return
  }

  const { entry, component } = found
  const propMap = new Map<string, (typeof component.props)[number]>()
  for (const p of component.props) {
    propMap.set(p.name, p)
    propMap.set(p.attr, p)
  }
  for (const m of component.models) {
    propMap.set(m.name, {
      name: m.name,
      attr: m.name === 'modelValue' ? 'model-value' : m.name,
      type: m.type,
      optional: true,
      ...(m.default !== undefined ? { default: m.default } : {}),
    })
  }

  let hasSpread = false
  for (const p of el.props) {
    if (p.type === NodeTypes.DIRECTIVE) {
      if (p.name === 'bind' && !p.arg) hasSpread = true
      if (p.name === 'model') {
        if (!p.arg) {
          if (!propMap.has('modelValue')) {
            push({
              severity: 'warning',
              rule: 'unsupported-v-model',
              message: `<${component.tag}> does not declare v-model (modelValue).`,
              line: loc.line,
              column: loc.column,
            })
          }
        } else if (p.arg.type === NodeTypes.SIMPLE_EXPRESSION && p.arg.isStatic) {
          const arg = kebabToCamel(p.arg.content)
          if (!propMap.has(arg)) {
            const candidates = component.models.map(m => m.name === 'modelValue' ? 'v-model' : `v-model:${m.name.replace(/([A-Z])/g, '-$1').toLowerCase()}`)
            push({
              severity: 'error',
              rule: 'unknown-model',
              message: `<${component.tag}> does not support v-model:${p.arg.content}.`,
              line: p.loc.start.line,
              column: p.loc.start.column,
              ...(candidates.length ? { suggestion: `Available: ${candidates.join(', ')}` } : {}),
            })
          }
        }
      }
      if (p.name === 'on' && p.arg?.type === NodeTypes.SIMPLE_EXPRESSION && p.arg.isStatic) {
        const ev = p.arg.content
        const camelEv = kebabToCamel(ev)
        if (component.emits.length && !NATIVE_EVENTS.has(ev) && !component.emits.some(e => e.name === ev || e.name === camelEv)) {
          const suggestion = closestMatch(ev, component.emits.map(e => e.listener.slice(1)), 3)
          push({
            severity: 'warning',
            rule: 'unknown-emit',
            message: `<${component.tag}> does not declare @${ev}.`,
            line: p.loc.start.line,
            column: p.loc.start.column,
            ...(suggestion ? { suggestion: `Did you mean @${suggestion}?` } : {}),
          })
        }
      }
      continue
    }

    if (p.type !== NodeTypes.ATTRIBUTE) continue
    const attrName = p.name
    if (attrName.startsWith('data-') || attrName.startsWith('aria-') || attrName.startsWith('on')) continue
    const camel = kebabToCamel(attrName)
    const prop = propMap.get(attrName) ?? propMap.get(camel)
    if (!prop) {
      if (HTML_ATTRS.has(attrName) || attrName.includes('.')) continue
      const isKnownElsewhere = PROP_LIKE_ATTRS.has(attrName)
      const suggestion = closestMatch(camel, component.props.map(x => x.name), 3)
      push({
        severity: isKnownElsewhere ? 'error' : 'warning',
        rule: 'unknown-prop',
        message: `\`${attrName}\` is not a declared prop of <${component.tag}>${isKnownElsewhere ? ' (it belongs to a different UNUY component)' : '; it will fall through to the root DOM element'}.`,
        line: p.loc.start.line,
        column: p.loc.start.column,
        ...(suggestion ? { suggestion: `Did you mean \`${suggestion}\`?` } : {}),
      })
      continue
    }

    const rawValue = p.value?.content ?? ''
    if (prop.values && p.value) {
      const isNum = prop.values.every(v => typeof v === 'number')
      const candidate: string | number = isNum && rawValue !== '' && !Number.isNaN(Number(rawValue)) ? Number(rawValue) : rawValue
      if (!prop.values.includes(candidate)) {
        push({
          severity: 'error',
          rule: 'invalid-prop-value',
          message: `Invalid value "${rawValue}" for \`${prop.name}\` on <${component.tag}>.`,
          line: p.loc.start.line,
          column: p.loc.start.column,
          suggestion: `Allowed values: ${prop.values.map(v => JSON.stringify(v)).join(' | ')}`,
        })
      }
    }
    if (prop.type === 'boolean' && p.value && (rawValue === 'true' || rawValue === 'false')) {
      push({
        severity: 'warning',
        rule: 'boolean-binding',
        message: `\`${prop.name}\` on <${component.tag}> is a boolean; use \`${prop.attr}\` or \`:${prop.attr}="${rawValue}"\` instead of "${prop.attr}="${rawValue}"".`,
        line: p.loc.start.line,
        column: p.loc.start.column,
      })
    }
  }

  if (!hasSpread) {
    for (const p of component.props) {
      if (p.optional || p.inherited || p.name === 'class') continue
      if (!hasAttr(el.props, p.name) && !(p.name === 'modelValue' && el.props.some(x => x.type === NodeTypes.DIRECTIVE && x.name === 'model' && !x.arg))) {
        push({
          severity: 'error',
          rule: 'missing-required-prop',
          message: `<${component.tag}> is missing required prop \`${p.name}\` (${p.type}).`,
          line: loc.line,
          column: loc.column,
          ...(entry.examples[0] ? { suggestion: `See get_component_examples("${entry.name}") for usage.` } : {}),
        })
      }
    }
  }

  if (component.name === 'Button') {
    const size = staticAttrValue(el.props, 'size')
    if (size?.startsWith('icon') && !hasAttr(el.props, 'aria-label') && !hasAttr(el.props, 'aria-labelledby')) {
      push({
        severity: 'error',
        rule: 'a11y-icon-button',
        message: `Icon-only <UiButton size="${size}"> needs an aria-label.`,
        line: loc.line,
        column: loc.column,
      })
    }
  }
}

function checkNativeElement(
  el: ElementNode,
  loc: { line: number; column: number },
  push: (issue: ValidationIssue) => void,
) {
  if (el.tag === 'select' || el.tag === 'ui-native-select' || el.tag === 'UiNativeSelect') {
    push({
      severity: 'warning',
      rule: 'prefer-select',
      message: `Avoid <${el.tag}>; its dropdown ignores UNUY tokens. Use <UiSelect> (short list) or <UiCombobox> (searchable long list).`,
      line: loc.line,
      column: loc.column,
    })
  }
  if (el.tag === 'input') {
    const type = staticAttrValue(el.props, 'type')
    if (type === 'date' || type === 'datetime-local') {
      push({
        severity: 'warning',
        rule: 'prefer-date-picker',
        message: `Use <UiDatePicker> (v-model ISO YYYY-MM-DD) or <UiDateRangePicker> instead of <input type="${type}">.`,
        line: loc.line,
        column: loc.column,
      })
    } else if (type === 'range') {
      push({
        severity: 'warning',
        rule: 'prefer-slider',
        message: `Use <UiSlider> instead of <input type="range">.`,
        line: loc.line,
        column: loc.column,
      })
    }
  }
  if (el.tag === 'img' && !hasAttr(el.props, 'alt')) {
    push({
      severity: 'warning',
      rule: 'a11y-img-alt',
      message: `<img> is missing an alt attribute (use alt="" for decorative images).`,
      line: loc.line,
      column: loc.column,
    })
  }
  if (el.tag === 'button') {
    const hasLabel = hasAttr(el.props, 'aria-label') || hasAttr(el.props, 'aria-labelledby')
    if (!hasLabel && !elementText(el)) {
      const onlyIcon = el.children.some(c => c.type === NodeTypes.ELEMENT && (c.tag.startsWith('Icon') || /^(Plus|Trash2|Pencil|X|Check|Chevron|Search|Bell|Settings|MoreHorizontal|Ellipsis)/.test(c.tag)))
      if (onlyIcon) {
        push({
          severity: 'error',
          rule: 'a11y-icon-button',
          message: `Icon-only <button> needs an aria-label.`,
          line: loc.line,
          column: loc.column,
        })
      }
    }
  }
}

function checkScript(
  script: string,
  lineOffset: number,
  push: (issue: ValidationIssue) => void,
) {
  const rules: { re: RegExp; rule: string; message: string; suggestion?: string }[] = [
    {
      re: /from\s+['"](?:unu-design-system|@unu\/design-system|@\/components\/ui\/[^'"]+|~\/components\/ui\/[^'"]+)['"]/g,
      rule: 'legacy-or-copied-import',
      message: 'Import from @unuy/vue/<name> (or @unuy/vue/blocks/<name>), not the old unu-design-system layer or copied components/ui source.',
    },
    {
      re: /from\s+['"](?:react|react-dom|lucide-react)['"]/g,
      rule: 'no-react-imports',
      message: 'UNUY UI apps use Vue 3 and @lucide/vue, not React packages.',
    },
    {
      re: /\bwindow\.(?:alert|confirm)\s*\(|(?<![\w$.])(?:alert|confirm)\s*\(\s*['"`]/g,
      rule: 'no-native-dialogs',
      message: 'Do not use native alert()/confirm(). Use toast() or await useConfirm()({ title, variant: "destructive" }).',
    },
  ]
  const hasConfirmProvider = /\buseConfirm\s*\(/.test(script)
  const lines = script.split('\n')
  for (const { re, rule, message } of rules) {
    lines.forEach((line, idx) => {
      re.lastIndex = 0
      const m = re.exec(line)
      if (m) {
        if (rule === 'no-native-dialogs' && hasConfirmProvider && !/\bwindow\.(?:alert|confirm)/.test(m[0]) && /^\s*confirm\s*\(/.test(m[0])) return
        push({
          severity: 'error',
          rule,
          message,
          line: lineOffset + idx + 1,
          column: m.index + 1,
        })
      }
    })
  }
}

export function validateCode(
  catalog: Catalog,
  code: string,
  options: { filename?: string; framework?: 'nuxt' | 'vue' } = {},
): ValidationResult {
  const issues: ValidationIssue[] = []
  const push = (issue: ValidationIssue) => issues.push(issue)
  const filename = options.filename ?? 'Component.vue'

  let template = code
  let lineMap: LineMap = { toFileLine: l => l }
  let hasSfcBlocks = false

  if (/<script[\s>]|<template[\s>]/i.test(code)) {
    hasSfcBlocks = true
    const { descriptor, errors } = parseSfc(code, { filename })
    for (const err of errors) {
      push({
        severity: 'error',
        rule: 'sfc-parse-error',
        message: err instanceof Error ? err.message : String(err),
      })
    }
    if (descriptor.template) {
      template = descriptor.template.content
      const offset = descriptor.template.loc.start.line - 1
      lineMap = { toFileLine: l => l + offset }
    } else {
      template = ''
    }
    if (descriptor.script) {
      checkScript(descriptor.script.content, descriptor.script.loc.start.line - 1, push)
    }
    if (descriptor.scriptSetup) {
      checkScript(descriptor.scriptSetup.content, descriptor.scriptSetup.loc.start.line - 1, push)
    }
  }

  if (template.trim()) {
    let ast: RootNode | undefined
    try {
      ast = baseParse(template, {
        onError: (err) => {
          push({
            severity: 'error',
            rule: 'template-parse-error',
            message: err.message,
            ...(err.loc ? { line: lineMap.toFileLine(err.loc.start.line), column: err.loc.start.column } : {}),
          })
        },
      })
    } catch (err) {
      push({
        severity: 'error',
        rule: 'template-parse-error',
        message: err instanceof Error ? err.message : String(err),
      })
    }

    if (ast) {
      const walk = (node: TemplateChildNode | RootNode) => {
        if (node.type === NodeTypes.ELEMENT) {
          const loc = { line: lineMap.toFileLine(node.loc.start.line), column: node.loc.start.column }
          checkComponentElement(catalog, node, loc, push)
          checkNativeElement(node, loc, push)
          const cls = staticAttrValue(node.props, 'class')
          if (cls) checkClasses(cls, node.tag, loc, push)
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
    }
  }

  if (!hasSfcBlocks && !code.trim()) {
    push({ severity: 'warning', rule: 'empty-input', message: 'No code provided to validate.' })
  }

  issues.sort((a, b) => (a.line ?? 0) - (b.line ?? 0) || (a.column ?? 0) - (b.column ?? 0))
  const errors = issues.filter(i => i.severity === 'error').length
  const warnings = issues.length - errors
  return {
    valid: errors === 0,
    framework: options.framework ?? 'nuxt',
    issues,
    summary: errors || warnings
      ? `${errors} error(s), ${warnings} warning(s) in ${filename}.`
      : `No UNUY UI issues found in ${filename}.`,
  }
}
