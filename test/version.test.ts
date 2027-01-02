import { describe, expect, it } from 'vitest';

import pkg from '../package.json';
import { VERSION } from '../src/const';

describe('version', () => {
  it('keeps the card banner version in sync with package.json', () => {
    expect(VERSION).toBe(pkg.version);
  });

  it('uses a semver-compatible version without a leading v', () => {
    expect(VERSION).toMatch(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
  });
});
