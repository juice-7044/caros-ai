import test from 'node:test'
import assert from 'node:assert/strict'
import { leadBody } from '../lib/caros-leads.ts'
import { submitRevenueAudit } from '../lib/revenue-audit-form.ts'

const CODE = '0123456789abcdef'

test('the website form body carries the team code from the page, never as a visitor field', () => {
  globalThis.window = { location: { search: `?team=${CODE}` } }
  try {
    const body = leadBody({ name: 'Jo', email: 'jo@example.com' })
    assert.equal(body._caros_member, CODE)
    assert.equal('website' in body, false)
    globalThis.window = { location: { search: '?team=ann@getcaros.com' } }
    assert.equal('_caros_member' in leadBody({ name: 'Jo', email: 'jo@example.com' }), false)
    globalThis.window = { location: { search: '?utm_campaign=0123456789abcdef' } }
    assert.equal('_caros_member' in leadBody({ name: 'Jo', email: 'jo@example.com' }), false, 'the campaign alone is not the member code')
  } finally {
    delete globalThis.window
  }
})

test('the audit form carries the team code in the native JSON body', async () => {
  globalThis.window = { location: { search: `?team=${CODE}` } }
  try {
    const calls = []
    const data = new FormData()
    data.set('email', 'unit@example.invalid')
    await submitRevenueAudit(data, async (url, init) => { calls.push([url, init]); return new Response('{"ok":true}') })
    assert.equal(JSON.parse(calls[0][1].body)._caros_member, CODE)
  } finally {
    delete globalThis.window
  }
})
