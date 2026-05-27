import { describe, it, expect } from 'vitest';
import { ROLES } from '../lib/api';

describe('Auth Constants', () => {
  it('should have correct ROLES', () => {
    expect(ROLES.ADMIN).toBe('ADMIN');
    expect(ROLES.VENDOR).toBe('VENDOR');
    expect(ROLES.COURIER).toBe('COURIER');
    expect(ROLES.BUYER).toBe('BUYER');
  });
});
