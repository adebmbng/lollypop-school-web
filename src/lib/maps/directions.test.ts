import { describe, expect, it } from 'vitest';
import { mapsDirectionsUrl } from './directions';

describe('mapsDirectionsUrl', () => {
  it('encodes the destination into a maps directions link', () => {
    const url = mapsDirectionsUrl('12 Orchard Lane, Maplewood');
    expect(url).toContain('google.com/maps/dir');
    expect(url).toContain(encodeURIComponent('12 Orchard Lane, Maplewood'));
  });
});
