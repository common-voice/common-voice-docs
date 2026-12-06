// The release stage of each page's feature (pages.json), and what a page and its menu item show for it.
import pages from './pages.json' with { type: 'json' }

/** The folder whose pages describe app screens: each of them states its stage. */
export const STAGED_FOLDER = 'manual'

const STAGES = ['planned', 'beta', 'open']
const VERSION = /^\d+\.\d+\.\d+$/

const trimSlashes = (path) => path.replace(/^\/+|\/+$/g, '')

/** A page's key in the list, from its route id or its address: without the site's base and the language folder. */
export function pageKey(path, locale = '', base = '') {
  let key = trimSlashes(path)
  for (const prefix of [trimSlashes(base), locale]) {
    if (prefix && (key === prefix || key.startsWith(`${prefix}/`))) key = trimSlashes(key.slice(prefix.length))
  }
  return key
}

/** A page's stage record, or undefined for a page that has none. */
export function stageOf(key, list = pages) {
  return Object.hasOwn(list, key) ? list[key] : undefined
}

/** The line under a page's title, as a site string and its values. */
export function stageLine({ stage, introduced, updated }) {
  if (stage === 'planned') return { key: 'stage.planned', values: {} }
  if (updated) return { key: 'stage.updated', values: { version: updated } }
  return { key: 'stage.introduced', values: { version: introduced } }
}

/** The menu badge of a page in Beta; a menu item takes one badge, so one it already has is named before it. */
export function betaBadge(badge, word) {
  return { variant: 'caution', text: badge ? `${badge.text} · ${word}` : word }
}

/** Every reason a stage record is not usable, empty when it is. */
export function recordProblems({ stage, introduced, updated, ...rest }) {
  const problems = Object.keys(rest).map((field) => `unknown field "${field}"`)
  if (!STAGES.includes(stage)) problems.push(`the stage is one of ${STAGES.join(', ')}`)
  if (stage === 'planned' && (introduced || updated)) problems.push('a planned page names no version')
  if (stage !== 'planned' && !introduced) problems.push('a page in use names the version that introduced it')
  for (const version of [introduced, updated]) {
    if (version !== undefined && !VERSION.test(version)) problems.push(`"${version}" is not a version like 2.1.0`)
  }
  return problems
}

export { pages }
