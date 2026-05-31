import { expect, test, vi } from 'vitest'
import { ROLES } from '../lib/api'

test('ROLES constants are correct', () => {
  expect(ROLES.BUYER).toBe('BUYER')
  expect(ROLES.VENDOR).toBe('VENDOR')
  expect(ROLES.COURIER).toBe('COURIER')
  expect(ROLES.ADMIN).toBe('ADMIN')
})
