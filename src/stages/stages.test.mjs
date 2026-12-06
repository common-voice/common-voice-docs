// Tests for the page stages: every manual page states one, and each is shown as it should be.
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { betaBadge, pageKey, pages, recordProblems, STAGED_FOLDER, stageLine, stageOf } from './stages.mjs'

const english = fileURLToPath(new URL('../content/docs/en/', import.meta.url))

test('every manual page states its stage, and every record has its page', () => {
  const files = globSync(`${STAGED_FOLDER}/**/*.{md,mdx}`, { cwd: english })
  const keys = files.map((file) =>
    file
      .replaceAll('\\', '/')
      .replace(/\.mdx?$/, '')
      .replace(/\/index$/, '')
  )
  assert.deepEqual(Object.keys(pages).sort(), keys.sort())
})

test('every record is usable', () => {
  for (const [key, record] of Object.entries(pages)) assert.deepEqual(recordProblems(record), [], key)
})

test('a record with a wrong stage or version is refused', () => {
  assert.equal(recordProblems({ stage: 'alpha', introduced: '2.0.0' }).length, 1)
  assert.equal(recordProblems({ stage: 'planned', introduced: '2.0.0' }).length, 1)
  assert.equal(recordProblems({ stage: 'beta' }).length, 1)
  assert.equal(recordProblems({ stage: 'open', introduced: 'v2' }).length, 1)
  assert.equal(recordProblems({ stage: 'open', introduced: '2.0.0', version: '2.0.0' }).length, 1)
})

test('every stage word is an English site string', () => {
  const strings = JSON.parse(readFileSync(new URL('../content/i18n/en.json', import.meta.url), 'utf8'))
  const records = [
    { stage: 'planned' },
    { stage: 'beta', introduced: '2.0.0' },
    { stage: 'open', introduced: '2.0.0', updated: '2.1.0' },
  ]
  for (const key of [...records.map((record) => stageLine(record).key), 'stage.beta']) assert.ok(strings[key], key)
})

test('a page is found by its route id and by its menu address', () => {
  assert.equal(pageKey('en/manual/profile/profile', 'en'), 'manual/profile/profile')
  assert.equal(pageKey('fr/manual', 'fr'), 'manual')
  assert.equal(pageKey('/common-voice-docs/en/manual/', 'en', '/common-voice-docs'), 'manual')
  assert.equal(pageKey('/common-voice-docs/en/', 'en', '/common-voice-docs/'), '')
  assert.equal(pageKey('english', 'en'), 'english')
  assert.equal(stageOf('faq'), undefined)
  assert.equal(stageOf('toString'), undefined)
})

test('the line says planned, then the version that introduced or last changed the page', () => {
  assert.deepEqual(stageLine({ stage: 'planned' }), { key: 'stage.planned', values: {} })
  assert.deepEqual(stageLine({ stage: 'beta', introduced: '2.1.0' }), {
    key: 'stage.introduced',
    values: { version: '2.1.0' },
  })
  assert.deepEqual(stageLine({ stage: 'open', introduced: '2.1.0', updated: '2.3.0' }), {
    key: 'stage.updated',
    values: { version: '2.3.0' },
  })
})

test('a Beta badge keeps the badge the menu item has', () => {
  assert.deepEqual(betaBadge(undefined, 'BETA'), { variant: 'caution', text: 'BETA' })
  assert.equal(betaBadge({ text: 'Moderators' }, 'BETA').text, 'Moderators · BETA')
})
