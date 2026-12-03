/**
 * Where a dashboard ad is allowed. Pure function: no environment variables, so tests can import it.
 * Ads render only on /app, for a signed-in user, after auth has resolved, on a screen that
 * already has a plan. Loading, sign-in, error and empty screens stay blank.
 */
export function canShowDashboardAd({ signedIn = false, authReady = false, pathname = '', screen = 'ready' } = {}) {
  if (!signedIn || !authReady) return false;
  if (screen !== 'ready') return false;
  return /^\/app(\/|$)/.test(pathname);
}
