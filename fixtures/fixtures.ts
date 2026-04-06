import { test as base } from '@playwright/test';

/**
 * Central place for custom fixtures. Replace `test` with `base.extend({ ... })`
 * when you add fixtures so types stay inferred.
 */
export const test = base;

export { expect } from '@playwright/test';
