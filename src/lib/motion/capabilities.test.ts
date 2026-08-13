import { describe, expect, it } from 'vitest';
import { isLowPowerEnvironment } from './capabilities';

describe('isLowPowerEnvironment', () => {
  it('enables the light path for Save-Data connections', () => {
    expect(isLowPowerEnvironment({ connection: { saveData: true } })).toBe(true);
  });

  it('enables the light path for small devices', () => {
    expect(isLowPowerEnvironment({ deviceMemory: 2 })).toBe(true);
    expect(isLowPowerEnvironment({ hardwareConcurrency: 2 })).toBe(true);
  });

  it('keeps enhanced motion available on capable connections', () => {
    expect(isLowPowerEnvironment({ deviceMemory: 8, hardwareConcurrency: 8 })).toBe(false);
  });
});
