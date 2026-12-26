import { createContext, useContext } from 'react'

export const LanguageContext = createContext('ar')
export function useLanguage() {
  return useContext(LanguageContext)
}
