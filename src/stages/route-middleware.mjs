// Adds the Beta badge to the menu item of every page in Beta.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import { betaBadge, pageKey, stageOf } from './stages.mjs'

export const onRequest = defineRouteMiddleware((context) => {
  const { sidebar, locale } = context.locals.starlightRoute
  const word = context.locals.t('stage.beta')
  const mark = (entries) => {
    for (const entry of entries) {
      if (entry.type === 'group') mark(entry.entries)
      else if (stageOf(pageKey(entry.href, locale, import.meta.env.BASE_URL))?.stage === 'beta') {
        entry.badge = betaBadge(entry.badge, word)
      }
    }
  }
  mark(sidebar)
})
