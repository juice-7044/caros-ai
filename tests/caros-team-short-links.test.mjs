import test from 'node:test'
import assert from 'node:assert/strict'
import { teamShortTarget, TEAM_SHORT_PAGES } from '../lib/team-short.ts'

const CODE = '0123456789abcdef'

test('a short team link redirects to the revenue audit with the code and team UTMs', () => {
  const url = new URL(teamShortTarget(CODE) ?? '')
  assert.equal(url.origin, 'https://getcaros.com')
  assert.equal(url.pathname, '/en/revenue-audit')
  assert.equal(url.searchParams.get('team'), CODE)
  assert.equal(url.searchParams.get('utm_source'), 'sales_team')
  assert.equal(url.searchParams.get('utm_medium'), 'referral')
  assert.equal(url.searchParams.get('utm_campaign'), CODE)
})

test('a page key moves the redirect to that form page and keeps the code', () => {
  const url = new URL(teamShortTarget(CODE, 'guide-hvac') ?? '')
  assert.equal(url.pathname, '/en/free/hvac-maintenance-agreements')
  assert.equal(url.searchParams.get('team'), CODE)
  assert.equal(TEAM_SHORT_PAGES['compare-podium'], '/en/caros-vs-podium')
})

test('a pasted getcaros.com path keeps its query, and nothing leaves getcaros.com', () => {
  const url = new URL(teamShortTarget(CODE, undefined, '/en/pricing?plan=growth') ?? '')
  assert.equal(url.pathname, '/en/pricing')
  assert.equal(url.searchParams.get('plan'), 'growth')
  assert.equal(url.searchParams.get('team'), CODE)
  assert.equal(teamShortTarget(CODE, 'not-a-page'), null)
  assert.equal(teamShortTarget('ann@getcaros.com'), null)
  assert.equal(teamShortTarget(CODE, undefined, 'https://evil.example/en/pricing'), null)
  assert.equal(teamShortTarget(CODE, undefined, '//evil.example/en/pricing'), null)
})
