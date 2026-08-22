import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = resolve(import.meta.dirname, '..', '..', '..');

describe('Reveal styles', () => {
  it('keeps the scripted-state selector global under CSS Modules', () => {
    const styles = readFileSync(
      resolve(ROOT, 'src/components/primitives/Reveal.module.css'),
      'utf8',
    );

    expect(styles).toMatch(/:global\(\.js\)\s+\.reveal:not\(\.isVisible\)/);
  });
});
