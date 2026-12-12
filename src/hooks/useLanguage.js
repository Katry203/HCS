import { useEffect, useState } from 'react'
import en from '../data/content.en'
import ar from '../data/content.ar'

const contentByLanguage = { en, ar }

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    if (new URLSearchParams(window.location.search).get('lang') === 'ar') return 'ar'
    try {
      return localStorage.getItem('hagar-language') === 'ar' ? 'ar' : 'en'
    } catch (error) {
      console.warn('Unable to read the saved language preference.', error)
      return 'en'
    }
  })

  useEffect(() => {
    const isArabic = language === 'ar'
    document.documentElement.lang = language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
    document.documentElement.dataset.language = language
    try {
      localStorage.setItem('hagar-language', language)
    } catch (error) {
      console.warn('Unable to save the language preference.', error)
    }
    const url = new URL(window.location.href)
    if (isArabic) url.searchParams.set('lang', 'ar')
    else url.searchParams.delete('lang')
    window.history.replaceState({}, '', url)
  }, [language])

  return {
    language,
    content: contentByLanguage[language],
    toggleLanguage: () => setLanguage((current) => current === 'en' ? 'ar' : 'en'),
  }
}
