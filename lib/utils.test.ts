import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn utility function', () => {
    it('should merge classes correctly', () => {
        expect(cn('btn', 'btn-primary')).toBe('btn btn-primary');
    });

    it('should handle conditional classes', () => {
        expect(cn('btn', true && 'active', false && 'disabled')).toBe('btn active');
        expect(cn('btn', null, undefined, 'text-sm')).toBe('btn text-sm');
        expect(cn({ 'btn-active': true, 'btn-disabled': false })).toBe('btn-active');
    });

    it('should resolve tailwind class conflicts correctly', () => {
        expect(cn('px-2 px-4')).toBe('px-4');
        expect(cn('p-4 p-2')).toBe('p-2');
        expect(cn('text-red-500 text-blue-500')).toBe('text-blue-500');
    });

    it('should handle array inputs and nested arguments', () => {
        expect(cn(['btn', 'btn-primary'], ['active', { 'text-white': true }])).toBe('btn btn-primary active text-white');
    });
});
