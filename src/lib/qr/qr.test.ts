import { describe, expect, it } from 'vitest';
import { QR_ERROR_CORRECTION, QR_QUIET_ZONE, testCardDataUrl, toDataUrl } from './qr';

describe('QR generation', () => {
  it('defaults to error correction M and a 4-module quiet zone', () => {
    expect(QR_ERROR_CORRECTION).toBe('M');
    expect(QR_QUIET_ZONE).toBe(4);
  });

  it('produces a PNG data URL', async () => {
    const url = await toDataUrl('https://x.test/g/Ab12_cdefGhij_klmn');
    expect(url).toMatch(/^data:image\/png;base64,/);
  });

  it('produces a printable test card data URL', async () => {
    const url = await testCardDataUrl('https://x.test/g/Ab12_cdefGhij_klmn', 'Maya');
    expect(url).toMatch(/^data:image\/png;base64,/);
  });
});
