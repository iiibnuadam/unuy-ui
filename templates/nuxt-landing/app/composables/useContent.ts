// The copy of every page, in one language. Pages read text only through this.
// The bilingual setup (`npx create-unuy-ui-app --i18n`) replaces this file with one that picks by locale.
import { campus } from '~/data/campus'
import { product } from '~/data/product'

export function useContent() {
  return computed(() => ({ product, campus }))
}
