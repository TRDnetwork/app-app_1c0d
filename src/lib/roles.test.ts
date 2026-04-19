import { describe, it, expect } from 'vitest';
import { hasRole, defaultRole } from './roles';

describe('Role Utilities', () => {
  it('has defaultRole set to "user"', () => {
    expect(defaultRole).toBe('user');
  });

  it('returns true when required role is user', () => {
    expect(hasRole('user', 'user')).toBe(true);
    expect(hasRole('admin', 'user')).toBe(true);
  });

  it('returns true only for admin when required role is admin', () => {
    expect(hasRole('admin', 'admin')).toBe(true);
    expect(hasRole('user', 'admin')).toBe(false);
    expect(hasRole('moderator', 'admin')).toBe(false);
  });

  it('returns true for all roles when required role is user', () => {
    expect(hasRole('user', 'user')).toBe(true);
    expect(hasRole('admin', 'user')).toBe(true);
    expect(hasRole('moderator', 'user')).toBe(true);
  });

  it('handles unknown roles gracefully', () => {
    // @ts-expect-error testing invalid input
    expect(hasRole('guest', 'user')).toBe(true);
    // @ts-expect-error testing invalid input
    expect(hasRole('admin', 'owner')).toBe(false);
  });
});