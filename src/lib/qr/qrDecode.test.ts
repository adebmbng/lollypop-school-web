import QRCode from 'qrcode';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

/**
 * Proves the QR codes this project generates (error correction M + 4-module
 * quiet zone) are actually decodable by a scanner — the strongest automated
 * proxy for "test printed codes" without physical hardware. jsQR is the same
 * fallback the in-app scanner uses.
 */
function renderImageData(text: string) {
  const qr = QRCode.create(text, { errorCorrectionLevel: 'M' });
  const margin = 4; // ISO/IEC 18004 quiet zone
  const size = qr.modules.size + margin * 2;
  const data = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const mx = x - margin;
      const my = y - margin;
      const dark =
        mx >= 0 &&
        my >= 0 &&
        mx < qr.modules.size &&
        my < qr.modules.size &&
        qr.modules.get(mx, my);
      const value = dark ? 0 : 255;
      const i = (y * size + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = value;
      data[i + 3] = 255;
    }
  }
  return { data, width: size, height: size };
}

describe('QR decode round-trip', () => {
  it('a profile-token QR decodes back to its value', () => {
    const token = 'Ab12_cdefGhij_klmn';
    const image = renderImageData(`https://example.test/g/${token}`);
    const decoded = jsQR(image.data, image.width, image.height, {
      inversionAttempts: 'dontInvert',
    });
    expect(decoded?.data).toBe(`https://example.test/g/${token}`);
  });

  it('error correction tolerates a few altered modules', () => {
    // Corrupt a handful of modules; M (20%) should still decode.
    const text = 'https://example.test/g/ClaSSRooM2026_Prf_0007';
    const image = renderImageData(text);
    const flip = (x: number, y: number) => {
      const i = (y * image.width + x) * 4;
      image.data[i] = image.data[i] === 255 ? 0 : 255;
      image.data[i + 1] = image.data[i];
      image.data[i + 2] = image.data[i];
    };
    // Flip 8 modules in the central data region (module coords offset by the
    // 4-module quiet zone), well away from the three 7x7 finder patterns and
    // the timing row/column (which are not error-corrected). Well under the
    // 20% threshold.
    flip(10 + 4, 10 + 4);
    flip(11 + 4, 12 + 4);
    flip(12 + 4, 11 + 4);
    flip(13 + 4, 13 + 4);
    flip(14 + 4, 12 + 4);
    flip(15 + 4, 10 + 4);
    flip(16 + 4, 14 + 4);
    flip(12 + 4, 15 + 4);
    const decoded = jsQR(image.data, image.width, image.height, {
      inversionAttempts: 'dontInvert',
    });
    expect(decoded?.data).toBe(text);
  });
});
