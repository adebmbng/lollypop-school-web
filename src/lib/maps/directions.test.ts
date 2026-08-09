import { describe, expect, it } from 'vitest';
import { mapsDirectionsUrl } from './directions';

describe('mapsDirectionsUrl', () => {
  it('encodes the destination into a maps directions link', () => {
    const address = 'Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia';
    const url = mapsDirectionsUrl(address);
    expect(url).toContain('google.com/maps/dir');
    expect(url).toContain(encodeURIComponent(address));
  });
});
