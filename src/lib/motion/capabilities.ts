export interface MotionConnection {
  saveData?: boolean;
}

export interface MotionNavigator {
  connection?: MotionConnection;
  deviceMemory?: number;
  hardwareConcurrency?: number;
}

/**
 * Returns true when the browser has signalled that continuous decorative
 * motion should be kept light. This is deliberately conservative: essential
 * content and one-shot transitions still work when enhanced motion is off.
 */
export function isLowPowerEnvironment(
  navigatorLike: MotionNavigator | undefined = typeof navigator === 'undefined'
    ? undefined
    : navigator,
): boolean {
  if (!navigatorLike) return false;
  if (navigatorLike.connection?.saveData) return true;
  if (typeof navigatorLike.deviceMemory === 'number' && navigatorLike.deviceMemory <= 2) {
    return true;
  }
  return (
    typeof navigatorLike.hardwareConcurrency === 'number' && navigatorLike.hardwareConcurrency <= 2
  );
}
