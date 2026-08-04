import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn utility function', () => {
  it('should merge tailwind classes correctly', () => {
    const result = cn('text-red-500', 'bg-blue-500', 'text-blue-500');
    // twMerge should handle conflicts (e.g. text color)
    expect(result).toContain('bg-blue-500');
    expect(result).toContain('text-blue-500');
    expect(result).not.toContain('text-red-500');
  });

  it('should handle falsy/empty/conditional inputs', () => {
    const isActive = false;
    const isError = true;
    const result = cn(
      'base-class',
      isActive && 'active-class',
      isError && 'error-class',
      null,
      undefined,
      ''
    );
    expect(result).toContain('base-class');
    expect(result).toContain('error-class');
    expect(result).not.toContain('active-class');
  });
});
