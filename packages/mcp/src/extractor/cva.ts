import ts from 'typescript'
import type { VariantSetMeta } from '../types.js'

function evalKey(node: ts.PropertyName): string | undefined {
  if (ts.isIdentifier(node) || ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text
  return undefined
}

function evalStaticString(node: ts.Expression): string | undefined {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isIdentifier(node) && node.text === 'undefined') return undefined
  return undefined
}

/** Extracts variant names, values and defaultVariants from `cva("...", { variants: {...}, defaultVariants: {...} })`. */
export function extractCvaFromSource(sourceFile: ts.SourceFile): VariantSetMeta[] {
  const out: VariantSetMeta[] = []

  const visit = (node: ts.Node) => {
    if (
      ts.isVariableDeclaration(node)
      && ts.isIdentifier(node.name)
      && node.initializer
      && ts.isCallExpression(node.initializer)
      && node.initializer.expression.getText(sourceFile) === 'cva'
    ) {
      const exportName = node.name.text
      const config = node.initializer.arguments[1]
      const variants: VariantSetMeta['variants'] = {}
      if (config && ts.isObjectLiteralExpression(config)) {
        let defaults: Record<string, string> = {}
        for (const prop of config.properties) {
          if (!ts.isPropertyAssignment(prop)) continue
          const key = evalKey(prop.name)
          if (key === 'defaultVariants' && ts.isObjectLiteralExpression(prop.initializer)) {
            for (const dp of prop.initializer.properties) {
              if (!ts.isPropertyAssignment(dp)) continue
              const dk = evalKey(dp.name)
              const dv = evalStaticString(dp.initializer)
              if (dk && dv !== undefined) defaults[dk] = dv
            }
          } else if (key === 'variants' && ts.isObjectLiteralExpression(prop.initializer)) {
            for (const vp of prop.initializer.properties) {
              if (!ts.isPropertyAssignment(vp)) continue
              const groupName = evalKey(vp.name)
              if (!groupName || !ts.isObjectLiteralExpression(vp.initializer)) continue
              const values: string[] = []
              for (const val of vp.initializer.properties) {
                if (!ts.isPropertyAssignment(val) && !ts.isShorthandPropertyAssignment(val)) continue
                const vk = evalKey(val.name)
                if (vk !== undefined) values.push(vk)
              }
              variants[groupName] = { values }
            }
          }
        }
        for (const [k, v] of Object.entries(defaults)) {
          if (variants[k]) variants[k]!.default = v
        }
      }
      if (Object.keys(variants).length) out.push({ exportName, variants })
    }
    node.forEachChild(visit)
  }
  visit(sourceFile)
  return out
}
