// Content collections: the docs pages, one folder per language, and the site's own words per language.
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'

// Words the site adds itself, beside the ones the theme ships in each language.
const words = z.object({
  'stage.planned': z.string().optional(),
  'stage.introduced': z.string().optional(),
  'stage.updated': z.string().optional(),
  'stage.beta': z.string().optional(),
})

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema({ extend: words }) }),
}
