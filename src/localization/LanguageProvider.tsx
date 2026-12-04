import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translate, type AdminLanguage } from './translations'
import { LanguageContext } from './useLanguage'

const languageStorageKey = 'myanmarbiz.admin.language'
const translatedTextNodes = new WeakMap<Text, { original: string; rendered: string }>()
const translatedAttributes = new WeakMap<Element, Map<string, { original: string; rendered: string }>>()
const translatableAttributes = ['aria-label', 'aria-description', 'placeholder', 'title', 'alt', 'data-placeholder']

function storedLanguage(): AdminLanguage {
  try {
    return window.localStorage.getItem(languageStorageKey) === 'my' ? 'my' : 'en'
  } catch {
    return 'en'
  }
}

function translateTextNode(node: Text, language: AdminLanguage) {
  const previous = translatedTextNodes.get(node)
  const original = previous && (node.data === previous.rendered || node.data === previous.original)
    ? previous.original
    : node.data
  const rendered = translate(original, language)
  if (node.data !== rendered) node.data = rendered
  translatedTextNodes.set(node, { original, rendered })
}

function translateElementAttributes(element: Element, language: AdminLanguage) {
  let attributes = translatedAttributes.get(element)
  if (!attributes) {
    attributes = new Map()
    translatedAttributes.set(element, attributes)
  }

  for (const name of translatableAttributes) {
    const current = element.getAttribute(name)
    if (current === null) continue
    const previous = attributes.get(name)
    const original = previous && (current === previous.rendered || current === previous.original)
      ? previous.original
      : current
    const rendered = translate(original, language)
    if (current !== rendered) element.setAttribute(name, rendered)
    attributes.set(name, { original, rendered })
  }
}

function translateTree(root: Element, language: AdminLanguage) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    const parent = node.parentElement
    if (parent && !['SCRIPT', 'STYLE'].includes(parent.tagName)) translateTextNode(node as Text, language)
    node = walker.nextNode()
  }
  translateElementAttributes(root, language)
  root.querySelectorAll('*').forEach((element) => translateElementAttributes(element, language))
  document.documentElement.lang = language
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<AdminLanguage>(storedLanguage)
  const toggleLanguage = useCallback(() => {
    setLanguage((current) => {
      const next = current === 'en' ? 'my' : 'en'
      try {
        window.localStorage.setItem(languageStorageKey, next)
      } catch {
        // The current selection still applies when storage is unavailable.
      }
      return next
    })
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(languageStorageKey, language)
    } catch {
      // The current selection still applies when storage is unavailable.
    }

    const root = document.documentElement
    translateTree(root, language)
    const observer = new MutationObserver(() => translateTree(root, language))
    observer.observe(root, {
      attributes: true,
      attributeFilter: translatableAttributes,
      characterData: true,
      childList: true,
      subtree: true,
    })
    return () => observer.disconnect()
  }, [language])

  const value = useMemo(() => ({ language, toggleLanguage }), [language, toggleLanguage])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
