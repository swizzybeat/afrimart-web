import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('Tailwind Class Merger Helper', () => {
    it('should combine multiple space-separated string classes', () => {
        const result = cn('px-2 py-1', 'bg-blue-500');
        expect(result).toBe('px-2 py-1 bg-blue-500');
    });

    it('should correctly handle and merge conflicting Tailwind classes', () => {
        const result = cn('p-4', 'p-6');
        expect(result).toBe('p-6');
    });

    it('should handle conditional classes correctly', () => {
        const isActive = true;
        const isPending = false;
        const result = cn('px-4', isActive && 'bg-green-500', isPending && 'opacity-50');
        expect(result).toContain('px-4');
        expect(result).toContain('bg-green-500');
        expect(result).not.toContain('opacity-50');
    });
});
