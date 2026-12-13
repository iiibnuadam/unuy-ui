import { useData } from 'vitepress'

/** Pick the English or Indonesian text for the current page. */
export function useT() {
  const { lang } = useData()
  return (en: string, id: string) => (lang.value.startsWith('id') ? id : en)
}
