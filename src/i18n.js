import { createI18n } from 'vue-i18n'
import vi from './locales/vi.json'
import en from './locales/en.json'
import ko from './locales/ko.json'
import zh from './locales/zh.json'
import zhTW from './locales/zh-TW.json'

// Single source of truth for routes, switcher, <html lang> and og:locale
export const LOCALES = [
  { code: 'vi', path: '/', label: 'Tiếng Việt', short: 'VI', htmlLang: 'vi', ogLocale: 'vi_VN' },
  { code: 'en', path: '/en/', label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  { code: 'ko', path: '/ko/', label: '한국어', short: '한국어', htmlLang: 'ko', ogLocale: 'ko_KR' },
  { code: 'zh', path: '/zh/', label: '简体中文', short: '简体', htmlLang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'zh-TW', path: '/zh-tw/', label: '繁體中文', short: '繁體', htmlLang: 'zh-Hant', ogLocale: 'zh_TW' },
]

export const SUPPORT_LOCALES = LOCALES.map((l) => l.code)
export const DEFAULT_LOCALE = 'vi'

export function getLocale(code) {
  return LOCALES.find((l) => l.code === code) || LOCALES[0]
}

export function setupI18n(locale = DEFAULT_LOCALE) {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: DEFAULT_LOCALE,
    messages: { vi, en, ko, zh, 'zh-TW': zhTW },
  })
}
