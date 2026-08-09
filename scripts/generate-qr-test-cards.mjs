#!/usr/bin/env node
/**
 * Generates printable QR test cards for the profile codes.
 *
 * Usage: node scripts/generate-qr-test-cards.mjs "<base-url>"
 * e.g. node scripts/generate-qr-test-cards.mjs "https://lollypop.example/g"
 *
 * Writes a set of PNG test cards (with a 4-module quiet zone and error
 * correction level M) into ./qr-test-cards for printing and verifying.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'qr-test-cards');
const baseUrl = process.argv[2] ?? 'https://lollypop.example/g';

const codes = [
  'Ab12_cdefGhij_klmn',
  'Revoked_Profile_Token_0001',
  'ClaSSRooM2026_Prf_0007',
];

mkdirSync(outDir, { recursive: true });

for (const token of codes) {
  const url = `${baseUrl}/${token}`;
  const png = await QRCode.toBuffer(url, {
    errorCorrectionLevel: 'M',
    margin: 4, // ISO/IEC 18004 quiet zone
    width: 512,
    color: { dark: '#1f1a17', light: '#ffffff' },
  });
  const file = join(outDir, `${token}.png`);
  writeFileSync(file, png);
  console.log(`wrote ${file}`);
}
console.log('Done. Print these at 100% — do not scale — to verify scanning.');