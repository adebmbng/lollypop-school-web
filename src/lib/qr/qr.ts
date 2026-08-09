import QRCode from 'qrcode';

/**
 * Standards-compliant QR generation for the graduate profile token.
 *
 * - Error correction level M (20%) so codes survive mild scuffs/wrinkles.
 * - Quiet zone: the QR spec requires a 4-module margin; we render into a
 *   canvas/PNG with an explicit quiet zone by scaling the code and adding a
 *   white border around it.
 * - The token itself is never embedded in analytics; the code carries the
 *   opaque profile token (or a resolvable short reference).
 */

export interface QrOptions {
  /** Error correction: low (L), medium (M), quartile (Q), high (H). */
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
  /** Quiet-zone modules around the code (ISO/IEC 18004 default is 4). */
  quietZone?: number;
  /** Output pixel size. */
  size?: number;
}

export async function toDataUrl(
  text: string,
  { errorCorrectionLevel = 'M', quietZone = 4, size = 512 }: QrOptions = {},
): Promise<string> {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel,
    margin: quietZone,
    width: size,
    color: { dark: '#1f1a17', light: '#ffffff' },
  });
}

/** A printable test card for verifying codes on paper. */
export async function testCardDataUrl(
  text: string,
  _label: string,
  { size = 512 }: QrOptions = {},
): Promise<string> {
  // The label is layered by the consumer; the QR keeps its quiet zone.
  return toDataUrl(text, { size });
}

export const QR_ERROR_CORRECTION = 'M' as const;
export const QR_QUIET_ZONE = 4 as const;
