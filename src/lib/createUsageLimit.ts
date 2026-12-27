type UsageLimit = {
  /** The number of uses allowed in each period. */
  max: number;
  periodMs: number;
};

/**
 * Counts uses per key and refuses the ones above the limit.
 *
 * The counts live in the memory of one server. They restart with it, and a host
 * that runs several copies of the site counts in each one.
 */
export function createUsageLimit({ max, periodMs }: UsageLimit) {
  const periods = new Map<string, { count: number; endsAt: number }>();

  return function use(key: string): boolean {
    const now = Date.now();
    for (const [storedKey, { endsAt }] of periods) {
      if (endsAt <= now) periods.delete(storedKey);
    }

    const period = periods.get(key) ?? { count: 0, endsAt: now + periodMs };
    if (period.count >= max) return false;

    periods.set(key, { ...period, count: period.count + 1 });
    return true;
  };
}
