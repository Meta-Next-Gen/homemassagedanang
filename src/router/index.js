import Home from '../pages/Home.vue'
import { LOCALES } from '../i18n'

export const routes = LOCALES.map((l) => ({
  path: l.path,
  component: Home,
  meta: { locale: l.code },
}))
