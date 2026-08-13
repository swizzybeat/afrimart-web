import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('utils.ts - cn Tailwind CSS class merger utility', () => {
    it('merges single and multiple standard CSS class names correctly', () => {
        expect(cn('px-2', 'py-1')).toBe('px-2 py-1');
        expect(cn('font-bold', null, undefined, false, 'text-red-500')).toBe('font-bold text-red-500');
    });

    it('resolves and merges tailwind conflicts correctly', () => {
        expect(cn('px-2 px-4')).toBe('px-4');
        expect(cn('p-4 p-2')).toBe('p-2');
        expect(cn('bg-red-500 bg-blue-500')).toBe('bg-blue-500');
    });
});
