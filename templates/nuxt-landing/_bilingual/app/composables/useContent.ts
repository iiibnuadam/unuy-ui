// The copy of every page for the current language. Pages read text only through this.
// Indonesian: app/data/*.ts · English: app/data/en/*.ts (same shape, so a missing key is a type error).
import { campus } from '~/data/campus'
import { campus as campusEn } from '~/data/en/campus'
import { product as productEn } from '~/data/en/product'
import { product } from '~/data/product'

export function useContent() {
  const { locale } = useI18n()
  return computed(() => (locale.value === 'en' ? { product: productEn, campus: campusEn } : { product, campus }))
}
