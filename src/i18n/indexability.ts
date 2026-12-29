/**
 * Single Source of Truth for Temporary Non-English Quality Pruning
 * aifreecalculator.com
 *
 * Generated from rendered <main> / prose word counts in dist/client/
 * (strictly <300 words on non-English calculator/tool detail pages;
 * ja/ko estimated from non-space chars: ja / 2.5, ko / 3.0).
 *
 * Rules:
 * - English ('en') pages are NEVER pruned.
 * - Static / hub / category landing pages are NEVER pruned.
 * - Every consumer (registry.ts hreflang, BaseLayout.astro robots meta,
 *   and astro.config.mjs sitemap filter) imports this single helper so
 *   pruned pages stay strictly synchronized across all 3 surfaces.
 *
 * Pruned entries: 732 URLs across 104 calculator/tool routes.
 */

export type NonEnLocale = 'hi' | 'es' | 'ja' | 'fr' | 'de' | 'pt' | 'ko' | 'it';
export type IndexableLocale = 'en' | NonEnLocale;

const NON_EN_LOCALES_SET = new Set<string>([
  'hi', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it',
]);

/**
 * Explicit static map of temporarily pruned non-English calculator/tool routes.
 * Keys are normalized un-prefixed route paths with leading & trailing slashes.
 */
export const PRUNED_LOCALES_BY_ROUTE: Readonly<Record<string, readonly NonEnLocale[]>> = {
  '/compiler-tools/cpp-compiler/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/brickwork-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/concrete-calculator/': ['de', 'ko'],
  '/construction/concrete-material-breakup-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/plaster-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/rcc-beam-steel-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/rcc-column-steel-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/rcc-footing-steel-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/rcc-slab-steel-calculator/': ['de', 'es', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/construction/side-drain-slab-boq-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/slab-steel-shuttering-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/construction/square-footage-calculator/': ['ko'],
  '/construction/steel-weight-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/401k-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/amortization-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/annual-income-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/auto-loan-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/compound-interest-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/credit-card-payoff-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/crypto-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/discount-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/emi-calculator/': ['de', 'es', 'fr', 'it', 'ko', 'pt'],
  '/finance/epf-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/fd-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/gratuity-calculator/': ['es', 'hi'],
  '/finance/gst-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/income-tax-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/margin-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/mortgage-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/nps-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/payment-calculator/': ['de', 'fr', 'it', 'ko', 'pt'],
  '/finance/ppf-calculator/': ['de', 'es', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/finance/rd-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/retirement-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/salary-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/sales-tax-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/simple-interest-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/sip-calculator/': ['ko'],
  '/finance/sukanya-samriddhi-yojana-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/swp-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/finance/xirr-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/image-compressor/': ['de', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/jpg-to-png/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/json-formatter/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/json-validator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/passport-photo-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/photo-collage-maker/': ['de', 'es', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/png-to-jpg/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/free-online-tools/qr-code-generator/': ['de', 'es', 'fr', 'hi', 'it', 'ko', 'pt'],
  '/free-online-tools/word-counter/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/general/age-calculator/': ['de', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/general/electricity-bill-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/general/fuel-cost-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/general/height-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/general/land-area-converter/': ['de', 'it', 'ko'],
  '/general/time-calculator/': ['ko'],
  '/general/tip-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/general/unit-converter/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/general/weight-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/health/a1c-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/health/bmi-calculator/': ['de', 'es', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/health/bmr-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/health/calorie-calculator/': ['de', 'es', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/health/macro-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/health/map-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/health/pregnancy-calculator/': ['ko'],
  '/health/sleep-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/image-tools/blur-image/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/math/exponential-form-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/math/exponential-function-calculator/': ['de', 'ja', 'ko'],
  '/math/exponential-growth-calculator/': ['de', 'fr', 'it', 'ja', 'ko', 'pt'],
  '/math/fraction-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/math/gpa-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/math/percentage-calculator/': ['ko'],
  '/math/random-number-generator-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/math/right-triangle-area-calculator/': ['ko'],
  '/math/roman-numeral-converter/': ['ko'],
  '/math/scientific-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/math/slope-calculator/': ['ko'],
  '/math/volume-calculator/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/math/volume-of-a-cylinder-calculator/': ['de', 'ja', 'ko'],
  '/pdf-tools/add-page-numbers-to-pdf/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/delete-pages-from-pdf/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/image-to-pdf/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/pdf-compress/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/pdf-merge/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/pdf-split/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/pdf-to-grayscale/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/pdf-to-image/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/pdf-to-word/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/protect-pdf/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/reorder-pdf-pages/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/rotate-pdf/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/unlock-pdf/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/pdf-tools/word-to-pdf/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/cute-timetable-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/daily-timetable-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/meal-timetable-planner/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/monthly-time-table-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/study-timetable-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/timetable-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/weekly-timetable-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/work-shift-schedule-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
  '/time-table-tools/workout-timetable-maker/': ['de', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pt'],
};

const PRUNED_SETS_BY_ROUTE = new Map<string, ReadonlySet<string>>(
  Object.entries(PRUNED_LOCALES_BY_ROUTE).map(([route, locales]) => [route, new Set(locales)])
);

function normalizeRoutePath(input: string): string {
  let clean = input.trim().replace(/\/+/g, '/');
  if (!clean.startsWith('/')) {
    clean = '/' + clean;
  }
  if (!clean.endsWith('/') && !clean.includes('.')) {
    clean = clean + '/';
  }
  return clean;
}

function splitLocaleAndRoute(input: string): { locale: IndexableLocale; routeKey: string } {
  let pathname = input.trim();
  if (pathname.startsWith('http://') || pathname.startsWith('https://')) {
    try {
      pathname = new URL(pathname).pathname;
    } catch {
      // fall through with raw string
    }
  }
  const normalized = normalizeRoutePath(pathname);
  const segments = normalized.split('/').filter(Boolean);
  if (segments.length > 0 && NON_EN_LOCALES_SET.has(segments[0])) {
    const locale = segments[0] as NonEnLocale;
    const rest = segments.slice(1);
    const routeKey = rest.length > 0 ? '/' + rest.join('/') + '/' : '/';
    return { locale, routeKey };
  }
  if (segments.length > 0 && segments[0] === 'en') {
    const rest = segments.slice(1);
    const routeKey = rest.length > 0 ? '/' + rest.join('/') + '/' : '/';
    return { locale: 'en', routeKey };
  }
  return { locale: 'en', routeKey: normalized };
}

/**
 * Temporarily non-indexable unavailable PDF tools & execution-disabled compilers
 * (48 previously indexable URLs: protect-pdf EN, unlock-pdf EN, cpp-compiler EN,
 * and all 9 locales of csharp, java, javascript, php, python compilers).
 * Preserves direct URL access and robots.txt crawlability.
 */
export const UNAVAILABLE_NOINDEX_ROUTES: ReadonlySet<string> = new Set([
  '/pdf-tools/protect-pdf/',
  '/pdf-tools/unlock-pdf/',
  '/compiler-tools/cpp-compiler/',
  '/compiler-tools/csharp-compiler/',
  '/compiler-tools/java-compiler/',
  '/compiler-tools/javascript-compiler/',
  '/compiler-tools/php-compiler/',
  '/compiler-tools/python-compiler/',
]);

/** Distinguish disabled execution from fully unavailable file operations. No locale has enabled these routes. */
export function getToolAvailability(path: string): 'available' | 'editor-only' | 'unavailable' {
  const { routeKey } = splitLocaleAndRoute(path);
  if (!UNAVAILABLE_NOINDEX_ROUTES.has(routeKey)) return 'available';
  return routeKey.startsWith('/compiler-tools/') ? 'editor-only' : 'unavailable';
}

/**
 * Returns true if the given (routeKey, locale) pair is temporarily pruned
 * (emits noindex, follow; excluded from sitemap and hreflang clusters).
 * English ('en') is excluded only for routes in UNAVAILABLE_NOINDEX_ROUTES.
 */
export function isRouteLocalePruned(routeKey: string, locale: string): boolean {
  const normalizedRoute = normalizeRoutePath(routeKey);
  if (UNAVAILABLE_NOINDEX_ROUTES.has(normalizedRoute)) {
    return locale === 'en' || NON_EN_LOCALES_SET.has(locale);
  }
  if (locale === 'en') return false;
  if (!NON_EN_LOCALES_SET.has(locale)) return false;
  const prunedSet = PRUNED_SETS_BY_ROUTE.get(normalizedRoute);
  return prunedSet ? prunedSet.has(locale) : false;
}

/**
 * Returns true if a URL or pathname (relative or absolute) points to a
 * temporarily pruned non-English calculator/tool page.
 */
export function isPathTemporarilyPruned(pathOrUrl: string): boolean {
  const { locale, routeKey } = splitLocaleAndRoute(pathOrUrl);
  return isRouteLocalePruned(routeKey, locale);
}

/**
 * Returns true if the given URL or pathname is indexable under the
 * temporary pruning policy.
 */
export function isPathIndexable(pathOrUrl: string): boolean {
  return !isPathTemporarilyPruned(pathOrUrl);
}
