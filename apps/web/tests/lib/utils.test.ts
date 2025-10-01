import { describe, expect, it } from 'vitest';

import { cn, formatNumber, formatRelativeTime } from '@/lib/utils';

describe('utils', () => {
  describe('cn', () => {
    it('should_merge_class_names', () => {
      const result = cn('px-4', 'py-2', 'bg-primary');
      expect(result).toBe('px-4 py-2 bg-primary');
    });

    it('should_handle_conditional_classes', () => {
      const isActive = true;
      const result = cn('base', isActive && 'active');
      expect(result).toBe('base active');
    });

    it('should_merge_tailwind_classes', () => {
      const result = cn('px-4', 'px-8');
      expect(result).toBe('px-8');
    });
  });

  describe('formatRelativeTime', () => {
    it('should_format_seconds_ago', () => {
      const date = new Date(Date.now() - 30 * 1000);
      expect(formatRelativeTime(date)).toBe('30s');
    });

    it('should_format_minutes_ago', () => {
      const date = new Date(Date.now() - 5 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('5m');
    });

    it('should_format_hours_ago', () => {
      const date = new Date(Date.now() - 3 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('3h');
    });

    it('should_format_days_ago', () => {
      const date = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(date)).toBe('2d');
    });

    it('should_format_date_for_older_posts', () => {
      const date = new Date('2024-01-15');
      const result = formatRelativeTime(date);
      expect(result).toMatch(/Jan \d+/);
    });
  });

  describe('formatNumber', () => {
    it('should_format_small_numbers', () => {
      expect(formatNumber(42)).toBe('42');
      expect(formatNumber(999)).toBe('999');
    });

    it('should_format_thousands', () => {
      expect(formatNumber(1000)).toBe('1.0K');
      expect(formatNumber(5432)).toBe('5.4K');
      expect(formatNumber(999999)).toBe('1000.0K');
    });

    it('should_format_millions', () => {
      expect(formatNumber(1000000)).toBe('1.0M');
      expect(formatNumber(2500000)).toBe('2.5M');
    });
  });
});
