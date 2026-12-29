import rawCalculators from './calculators.json';
import { isRouteLocalePruned, UNAVAILABLE_NOINDEX_ROUTES } from '../i18n/indexability';

export type CalculatorCategory =
  | 'General'
  | 'Construction'
  | 'Finance'
  | 'Health'
  | 'Math'
  | 'Free Online Tools'
  | 'Image Tools'
  | 'PDF Tools'
  | 'Compiler Tools'
  | 'Time Table Tools';

export interface Calculator {
  slug: string;
  name: string;
  category: CalculatorCategory;
  additionalCategories?: CalculatorCategory[];
  description: string;
  icon: string;
  keywords: string[];
  tags: string[];
  featured: boolean;
  isPopular?: boolean;
  aliases?: string[];
  path: string;
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
}

// Built-in aliases for smart search matching (e.g. Hindi/Common terminology & alternative names)
const CALCULATOR_ALIASES: Record<string, string[]> = {
  'rcc-slab-steel-calculator': ['slab steel', 'rcc slab', 'sariya calculator', 'sariya weight', 'rebar calculator', 'steel quantity', 'bar bending schedule', 'bbs slab'],
  'rcc-beam-steel-calculator': ['beam steel', 'rcc beam', 'beam sariya', 'beam stirrups', 'rings calculator', 'beam rebar'],
  'rcc-column-steel-calculator': ['column steel', 'column sariya', 'pillar steel', 'pillar sariya', 'column ties', 'column rebar'],
  'rcc-footing-steel-calculator': ['footing steel', 'foundation steel', 'footing mesh', 'mat rebar', 'foundation sariya'],
  'steel-weight-calculator': ['sariya weight', 'd2/162', 'tmt bar weight', 'steel rod weight', 'steel kg per meter', 'rebar weight'],
  'concrete-material-breakup-calculator': ['concrete ratio', 'cement sand aggregate', 'm20 concrete', 'm25 mix', 'concrete bags', 'mortar mix', '1.54 multiplier'],
  'brickwork-calculator': ['brick calculator', 'number of bricks', 'eent calculator', 'wall bricks', 'masonry estimator'],
  'plaster-calculator': ['plaster cement sand', 'plaster ratio', 'plastering estimator', 'wall plaster'],
  'emi-calculator': ['loan emi', 'home loan emi', 'car loan emi', 'personal loan calculator', 'personal loan emi', 'personal loan', 'kist calculator', 'monthly payment', 'installment calculator'],
  'payment-calculator': ['loan payment calculator', 'car payment calculator', 'mortgage payment calculator', 'car loan payment calculator', 'loan calculator', 'monthly payment calculator', 'loan term calculator', 'loan payoff calculator', 'amortization payment'],
  'sip-calculator': ['mutual fund sip', 'sip returns', 'step up sip', 'wealth calculator', 'crorepati calculator'],
  'swp-calculator': ['swp calculator', 'systematic withdrawal plan', 'swp with inflation', 'mutual fund swp', 'sbi swp calculator', 'swp planner', 'monthly withdrawal'],
  'xirr-calculator': ['xirr calculator', 'extended internal rate of return', 'sip xirr', 'mutual fund xirr', 'annualized return', 'irregular cash flow return', 'cagr vs xirr'],
  'ppf-calculator': ['ppf calculator', 'public provident fund', 'ppf interest', 'ppf maturity', 'ppf account', 'ppf scheme', 'ppf return', 'ppf 15 years', 'ppf tax free'],
  'income-tax-calculator': ['tax calculator', 'new tax regime', 'old tax regime', 'itr calculator', 'income tax india', 'salary tax'],
  'gratuity-calculator': ['gratuity calc', 'gratuity act 1972', 'gratuity calculation', 'retirement gratuity', 'service gratuity', 'gratuity rules', 'gratuity formula'],
  'gst-calculator': ['gst tax', 'gst add remove', 'reverse gst', 'cgst sgst igst', 'gst 18%'],
  'bmi-calculator': ['body mass index', 'weight height ratio', 'healthy weight', 'obesity calculator', 'fat check'],
  'age-calculator': ['exact age', 'date of birth calculator', 'dob calculator', 'birthday count', 'umra calculator'],
  'percentage-calculator': ['percent calc', 'marks percentage', 'discount percent', 'cgpa to percentage', 'pratishat'],
  'ratio-calculator': ['ratio calculator', 'proportion calculator', 'solve ratio', 'ratio simplifier', 'ratio scaling', 'equivalent ratio', 'aspect ratio calculator', 'anupat calculator', 'scale ratio'],
  'negative-marking-calculator': ['negative marking calculator', 'upsc negative marking calculator', '1/3 negative marking calculator', '0.25 negative marking calculator', '1/4 negative marking calculator', 'negative marking', 'negative marks', 'negative marking formula', 'exam score calculator', 'upsc negative marking', 'neet negative marking', 'jee negative marking', 'ssc negative marking', 'gate negative marks', 'wrong answer penalty', 'negative marks deduction'],
  'lcm-calculator': ['lcm calculator', 'least common multiple', 'lowest common multiple', 'lcm finder', 'find lcm', 'lcm with steps', 'lcm gcd', 'lcd calculator', 'laghutam samapavartak'],
  'roman-numeral-calculator': ['roman numeral calculator', 'roman numerals calculator', 'add roman numerals', 'roman math', 'roman arithmetic', 'calculate roman numerals'],
  'roman-numeral-converter': ['roman numeral converter', 'roman numerals converter', 'convert roman numerals to numbers', 'numbers to roman numerals', 'roman to arabic', 'arabic to roman', 'roman number translator'],
  'roman-numeral-date-converter': ['roman numeral date converter', 'date to roman numerals', 'roman date converter', 'roman numeral tattoo date', 'wedding anniversary roman numerals', 'birthday in roman numerals'],
  'square-footage-calculator': ['square footage calculator', 'sq ft calculator', 'square foot calculator', 'area calculator', 'square feet calculator', 'square yardage calculator', 'flooring calculator', 'paint calculator', 'room area', 'cost per square foot', 'sqft calc', 'carpet calculator', 'tile calculator'],
  'simple-interest-calculator': ['si calculator', 'sadharan byaj', 'interest rate calculation'],
  'compound-interest-calculator': ['ci calculator', 'chakravriddhi byaj', 'compounding calculator', 'annual interest'],
  'calorie-calculator': ['tdee calculator', 'daily calories', 'calorie intake', 'weight loss calories'],
  'bmr-calculator': ['basal metabolic rate', 'resting metabolism', 'mifflin st jeor'],
  'volume-calculator': ['volume calculator', 'tank volume', 'cylinder volume', 'pipe volume', 'pool volume', 'sphere volume', 'cone volume', 'prostate volume', 'water capacity', 'liters calculator', 'gallons to liters'],
  'credit-card-payoff-calculator': ['credit card payoff', 'credit card debt', 'debt snowball', 'pay off credit card', 'credit card interest', 'minimum payment calculator'],
  'land-area-converter': ['land area converter', 'bigha to sq ft', 'gaj to sq ft', 'bigha in acre', 'guntha to sq ft', 'jameen napne ka calculator', 'cent to sq ft', 'plot size converter', 'biswa to sq ft'],
  'sukanya-samriddhi-yojana-calculator': [
    'ssy calculator',
    'sukanya samriddhi yojana calculator',
    'sbi sukanya samriddhi yojana calculator',
    'post office sukanya samriddhi yojana calculator',
    'sukanya samriddhi yojana calculator sbi',
    'sukanya samriddhi yojana calculator post office',
    'sukanya samriddhi',
    'sukanya yojana',
    'ssy maturity',
    'ssy interest 8.2',
    'post office ssy',
    'beti bachao beti padhao yojana'
  ],
  'epf-calculator': ['epf calculator', 'pf calculator', 'provident fund calculator', 'epfo interest', 'pf balance', 'epf corpus', 'vpf calculator'],
  'rd-calculator': ['rd calculator', 'recurring deposit', 'post office rd', 'sbi rd', 'quarterly compounding rd', 'bank rd interest'],
  'macro-calculator': ['macro calculator', 'iifym calculator', 'protein calculator', 'macronutrient calculator', 'keto macros', 'bodybuilding macros', 'macros for fat loss'],
  'map-calculator': ['map calculator', 'map calculator bp', 'bp map calculator', 'map calculator nursing', 'mean arterial pressure', 'arterial pressure', 'map bp', 'blood pressure map', 'icu map', 'perfusion pressure'],
  'margin-calculator': [
    'margin calculator',
    'profit margin',
    'profit margin calculator',
    'gross margin',
    'gross margin calculator',
    'gross profit',
    'gross profit calculator',
    'sales margin',
    'sales margin calculator',
    'markup vs margin',
    'margin vs markup',
    'profit calculator',
    'cogs calculator',
    'selling price calculator',
    'labh margin',
    'margin formula'
  ],
  'annual-income-calculator': [
    'annual income calculator',
    'yearly income calculator',
    'annual salary calculator',
    'yearly salary calculator',
    'hourly to salary',
    'hourly to annual',
    'salary to hourly',
    'varshik aay calculator',
    'wage to salary',
    'gross annual income',
    'net annual income',
    'take home pay',
    'income calculator'
  ],
  'exponential-form-calculator': [
    'exponential form',
    'exponential form calculator',
    'log to exponential',
    'exponential to log',
    'prime factorization exponential form',
    'exponential notation',
    'ghat roop',
    'ghatiya roop',
    'prime factors exponents',
    'base and exponent calculator'
  ],
  'exponential-function-calculator': [
    'exponential function calculator',
    'exponential function solver',
    'exponential function from two points',
    'solve exponential function',
    'exponential equation calculator',
    'exponential function formula',
    'evaluate exponential function',
    'exponential growth calculator',
    'exponential decay calculator',
    'ghatiya falan calculator',
    'falan calculator',
    'two point exponential',
    'find exponential equation from two points'
  ],
  'exponential-growth-calculator': [
    'exponential growth calculator',
    'exponential decay calculator',
    'growth rate calculator',
    'exponential growth formula',
    'exponential decay formula',
    'ghatiya vriddhi calculator',
    'ghatiya kshay calculator',
    'doubling time calculator',
    'half life calculator',
    'continuous growth calculator',
    'population growth calculator'
  ],
  'right-triangle-area-calculator': [
    'right triangle area calculator',
    'area of a right triangle',
    'right triangle calculator',
    'right angled triangle area',
    'samkon tribhuj ka kshetrafal',
    'right triangle area formula',
    'hypotenuse area calculator',
    '45 45 90 triangle area',
    'pythagorean triangle area',
    'triangle area with legs'
  ],
  'volume-of-a-cylinder-calculator': [
    'volume of a cylinder calculator',
    'cylinder volume calculator',
    'cylinder volume',
    'calculate cylinder volume',
    'cylinder volume formula',
    'volume of a cylinder',
    'hollow cylinder calculator',
    'cylindrical shell volume',
    'pipe volume calculator',
    'belan ka aayatan',
    'cylinder volume from diameter',
    'cylinder volume from radius and height',
    'find cylinder height from volume',
    'find cylinder radius from volume',
    'oblique cylinder volume'
  ],
  'slope-calculator': [
    'slope calculator',
    'slope percentage calculator',
    'roof slope calculator',
    'roof pitch calculator',
    'wheelchair ramp slope calculator',
    'ramp slope calculator',
    'rise over run calculator',
    'dhalan calculator',
    'pitch to angle calculator',
    'slope angle calculator',
    'slope percentage to degrees',
    'degrees to slope percentage',
    'rafter length calculator',
    'calculate ramp length',
    'grade percentage calculator'
  ],
  'fuel-cost-calculator': [
    'fuel cost calculator',
    'fuel cost calculator india',
    'fuel cost calculator km india',
    'trip fuel cost calculator india',
    'fuel cost calculator uk',
    'journey fuel cost calculator',
    'petrol cost calculator',
    'diesel cost calculator',
    'fuel cost per km',
    'fuel cost per mile',
    'trip fuel cost',
    'journey fuel cost',
    'car fuel cost calculator',
    'road trip fuel cost calculator',
    'fuel consumption calculator',
    'petrol kharch calculator',
    'diesel kharcha',
    'fuel budget calculator'
  ],
  'pdf-merge': [
    'pdf merge',
    'merge pdf',
    'combine pdf',
    'join pdf',
    'pdf joiner',
    'pdf jodna'
  ],
  'pdf-split': [
    'pdf split',
    'pdf split online',
    'pdf split pages',
    'pdf split online free',
    'split pdf',
    'extract pdf',
    'separate pdf pages',
    'pdf cut',
    'pdf alag karna'
  ],
  'pdf-compress': [
    'pdf compress',
    'pdf compress online',
    'pdf compress 200kb',
    'compress pdf',
    'reduce pdf size',
    'pdf chota karna',
    'shrink pdf',
    'pdf size kam karna'
  ],
  'pdf-to-image': [
    'pdf to image',
    'pdf to image converter',
    'convert pdf to image',
    'pdf to image converter online',
    'pdf to image high quality',
    'pdf to png',
    'pdf to jpg',
    'pdf to photo',
    'pdf image converter',
    'pdf se photo banana'
  ],
  'image-to-pdf': [
    'image to pdf',
    'jpg to pdf',
    'png to pdf',
    'photo to pdf',
    'photo se pdf banana'
  ],
  'compress-image': [
    'compress image',
    'compress image online',
    'image compressor online',
    'reduce image size',
    'compress photo',
    'photo size reducer',
    'compress image to 50kb',
    'compress image to 100kb',
    'compress image to 20kb'
  ],
  'crop-image': [
    'crop image',
    'crop image online',
    'image cropper',
    'photo crop online',
    'photo cropper',
    'cut image',
    'crop picture'
  ],
  'resize-image': [
    'resize image',
    'resize image online',
    'image resizer online',
    'change image dimensions',
    'scale photo',
    'resize photo in kb',
    'photo pixel resizer'
  ],
  'webp-to-png': [
    'webp to png',
    'convert webp to png',
    'webp to png converter',
    'webp to png online',
    'webp convert to png'
  ],
  'webp-to-jpg': [
    'webp to jpg',
    'convert webp to jpg',
    'webp to jpg converter',
    'webp to jpeg',
    'webp to jpg online'
  ],
  'png-to-jpg-converter': [
    'png to jpg',
    'png to jpg converter',
    'convert png to jpg',
    'png to jpeg',
    'png to jpg online'
  ],
  'jpg-to-png-converter': [
    'jpg to png',
    'jpg to png converter',
    'convert jpg to png',
    'jpeg to png',
    'jpg to png online'
  ],
  'svg-to-png': [
    'svg to png',
    'convert svg to png',
    'svg to png converter',
    'vector to png',
    'svg to png online high resolution'
  ],
  'black-and-white-image': [
    'black and white image',
    'black and white image converter',
    'grayscale image online',
    'convert photo to black and white',
    'bw photo maker',
    'monochrome converter'
  ],
  'invert-image-colors': [
    'invert image colors',
    'invert image',
    'photo negative converter',
    'negative image online',
    'invert colors photo'
  ],
  'flip-rotate-image': [
    'flip and rotate image',
    'rotate image',
    'flip image online',
    'rotate photo 90 degrees',
    'mirror image online'
  ],
  'qr-code-generator-tool': [
    'qr code generator',
    'create qr code',
    'free qr code generator',
    'custom qr code online',
    'qr code maker'
  ],
  'blur-image': [
    'blur image',
    'blur image online',
    'blur photo online',
    'gaussian blur image',
    'blur picture tool'
  ],
  'image-color-palette': [
    'image color palette',
    'image color palette generator',
    'extract colors from image',
    'photo color picker palette',
    'image color extractor'
  ],
  'protect-pdf': [
    'protect pdf',
    'password protect pdf',
    'encrypt pdf',
    'lock pdf',
    'pdf password',
    'secure pdf',
    'pdf me password lagaye'
  ],
  'unlock-pdf': [
    'unlock pdf',
    'remove password from pdf',
    'decrypt pdf',
    'pdf password remover',
    'unlock secured pdf',
    'pdf ka password hataye'
  ],
  'rotate-pdf': [
    'rotate pdf',
    'rotate pdf pages',
    'turn pdf pages',
    'pdf rotation',
    'flip pdf',
    'pdf ghumaye'
  ],
  'add-page-numbers-to-pdf': [
    'add page numbers to pdf',
    'number pdf pages',
    'pdf page numbering',
    'insert page numbers pdf',
    'paginate pdf',
    'pdf me page number dale'
  ],
  'pdf-to-word': [
    'pdf to word',
    'convert pdf to word',
    'pdf to docx',
    'pdf to doc',
    'pdf se word banaye',
    'pdf word converter'
  ],
  'word-to-pdf': [
    'word to pdf',
    'convert word to pdf',
    'docx to pdf',
    'doc to pdf',
    'word se pdf banaye',
    'word pdf converter'
  ],
  'delete-pages-from-pdf': [
    'delete pages from pdf',
    'remove pages from pdf',
    'delete pdf pages',
    'remove pdf page',
    'cut pages from pdf',
    'pdf se page hataye'
  ],
  'reorder-pdf-pages': [
    'reorder pdf pages',
    'rearrange pdf pages',
    'organize pdf pages',
    'change pdf page order',
    'sort pdf pages',
    'pdf page aage piche kare'
  ],
  'pdf-to-grayscale': [
    'pdf to grayscale',
    'convert pdf to black and white',
    'black and white pdf',
    'monochrome pdf',
    'pdf to bw',
    'pdf black and white kare'
  ],
  'monthly-time-table-maker': [
    'monthly time table maker',
    'monthly timetable maker',
    'monthly schedule generator',
    'calendar timetable maker',
    'monthly planner online',
    'year calendar timetable',
    'monthly timetable printable',
    'month wise schedule maker'
  ],
  'cubic-yards-calculator': [
    'cubic yards calculator',
    'cubic yard calculator',
    'yardage calculator',
    'calculate cubic yards',
    'cubic yards to cubic feet',
    'cubic feet to cubic yards',
    'mulch calculator',
    'soil calculator',
    'gravel calculator',
    'concrete cubic yards',
    'cubic yard volume calculator'
  ]
};

export const calculators: Calculator[] = (rawCalculators as Calculator[])
  .filter((c, index, self) => index === self.findIndex((t) => t.slug === c.slug))
  .map((c) => {
    const aliases = CALCULATOR_ALIASES[c.slug] || [];
    return {
      ...c,
      aliases,
      featured: !UNAVAILABLE_NOINDEX_ROUTES.has(c.path) && c.featured,
      isPopular: !UNAVAILABLE_NOINDEX_ROUTES.has(c.path) && Boolean(c.tags?.includes('Popular') || c.featured),
    };
  });

/** Available, indexable tools shown in navigation, directory and search for a locale. Direct routes remain registered. */
export function getDiscoverableCalculators(locale = 'en'): Calculator[] {
  return calculators.filter(c => !isRouteLocalePruned(c.path, locale));
}
export const AVAILABLE_CALCULATORS = getDiscoverableCalculators();

export const categories: { name: CalculatorCategory; icon: string; description: string; path: string }[] = [
  {
    name: 'General',
    icon: '⚙️',
    description: 'Essential everyday calculators for age, date differences, percentage, time and unit conversions.',
    path: '/general/',
  },
  {
    name: 'Construction',
    icon: '🏗️',
    description: 'Civil engineering tools for RCC slabs, steel BBS, concrete mix design, brickwork, plaster, and BOQ estimates.',
    path: '/construction/',
  },
  {
    name: 'Finance',
    icon: '💰',
    description: 'Smart financial tools for loan EMI, SIP returns, Indian income tax slabs, GST, salary, and retirement.',
    path: '/finance/',
  },
  {
    name: 'Health',
    icon: '❤️',
    description: 'Health & fitness calculators for BMI, daily calories, BMR, and body fat percentage.',
    path: '/health/',
  },
  {
    name: 'Math',
    icon: '📐',
    description: 'Academic and scientific tools for GPA, standard deviation, fractions, scientific math, and RNG.',
    path: '/math/',
  },
  {
    name: 'Free Online Tools',
    icon: '🛠️',
    description: 'Free online browser-based utility tools for image compression, file conversion, text analysis, and developer utilities.',
    path: '/free-online-tools/',
  },
  {
    name: 'Image Tools',
    icon: '🖼️',
    description: 'Free online image tools for compressing, resizing, cropping, converting, editing, and generating images.',
    path: '/image-tools/',
  },
  {
    name: 'PDF Tools',
    icon: '📄',
    description: 'Free online browser-based PDF utilities for merging, splitting, compressing, and converting PDF documents.',
    path: '/pdf-tools/',
  },
  {
    name: 'Compiler Tools',
    icon: '💻',
    description: 'Browser-based HTML/CSS preview and SQLite practice. General-purpose code editors support editing and download only, without execution.',
    path: '/compiler-tools/',
  },
  {
    name: 'Time Table Tools',
    icon: '📅',
    description: 'Free online timetable makers, schedule generators, and routine planners for students, schools, workouts, and daily life.',
    path: '/time-table-tools/',
  },
];

// Cold-start O(1) Index Maps and Precomputed Lists
const calculatorBySlugMap = new Map<string, Calculator>();
for (const c of calculators) {
  calculatorBySlugMap.set(c.slug, c);
  const withoutSuffix = c.slug.replace('-calculator', '');
  if (!calculatorBySlugMap.has(withoutSuffix)) {
    calculatorBySlugMap.set(withoutSuffix, c);
  }
  if (!c.slug.endsWith('-calculator')) {
    calculatorBySlugMap.set(`${c.slug}-calculator`, c);
  }
}

const calculatorsByCategoryMap = new Map<string, Calculator[]>();
for (const cat of categories) {
  const catLower = cat.name.toLowerCase();
  const list = AVAILABLE_CALCULATORS.filter(
    (c) =>
      c.category.toLowerCase() === catLower ||
      (c.additionalCategories && c.additionalCategories.some((ac) => ac.toLowerCase() === catLower))
  );
  calculatorsByCategoryMap.set(catLower, list);
  const slugified = catLower.replace(/\s+/g, '-');
  if (!calculatorsByCategoryMap.has(slugified)) {
    calculatorsByCategoryMap.set(slugified, list);
  }
}

const featuredCalculatorsList = AVAILABLE_CALCULATORS.filter((c) => c.featured);

export function getCalculatorBySlug(slug: string): Calculator | undefined {
  if (!slug) return undefined;
  const match = calculatorBySlugMap.get(slug);
  if (match) return match;
  return calculatorBySlugMap.get(slug.replace('-calculator', ''));
}

export function getCalculatorsByCategory(category: CalculatorCategory): Calculator[] {
  return calculatorsByCategoryMap.get(category.toLowerCase()) || [];
}

export function getFeaturedCalculators(): Calculator[] {
  return featuredCalculatorsList;
}

// Precomputed Popular Calculators List
const prioritySlugs = [
  'emi-calculator',
  'sip-calculator',
  'rcc-slab-steel-calculator',
  'income-tax-calculator',
  'bmi-calculator',
  'age-calculator',
  'percentage-calculator',
  'steel-weight-calculator',
];

const precomputedPopularCalculators: Calculator[] = [];
for (const slug of prioritySlugs) {
  const calc = getCalculatorBySlug(slug);
  if (calc && !UNAVAILABLE_NOINDEX_ROUTES.has(calc.path) && !precomputedPopularCalculators.some((m) => m.slug === calc.slug)) {
    precomputedPopularCalculators.push(calc);
  }
}
const extraPopular = AVAILABLE_CALCULATORS.filter((c) => c.isPopular && !precomputedPopularCalculators.some((m) => m.slug === c.slug));
precomputedPopularCalculators.push(...extraPopular);

export function getPopularCalculators(limit: number = 6): Calculator[] {
  return precomputedPopularCalculators.slice(0, limit);
}

// Precomputed Construction Spotlight Calculators List
const constructionPriority = [
  'rcc-slab-steel-calculator',
  'rcc-beam-steel-calculator',
  'rcc-column-steel-calculator',
  'rcc-footing-steel-calculator',
  'steel-weight-calculator',
  'concrete-material-breakup-calculator',
  'brickwork-calculator',
  'plaster-calculator',
];

const precomputedConstructionSpotlight: Calculator[] = [];
for (const slug of constructionPriority) {
  const calc = getCalculatorBySlug(slug);
  if (calc && !precomputedConstructionSpotlight.some((m) => m.slug === calc.slug)) {
    precomputedConstructionSpotlight.push(calc);
  }
}
const extraConstruction = calculators.filter((c) => c.category === 'Construction' && !precomputedConstructionSpotlight.some((m) => m.slug === c.slug));
precomputedConstructionSpotlight.push(...extraConstruction);

export function getConstructionSpotlightCalculators(limit: number = 8): Calculator[] {
  return precomputedConstructionSpotlight.slice(0, limit);
}

export function searchCalculators(query: string): Calculator[] {
  const q = query.toLowerCase().trim();
  if (!q) return AVAILABLE_CALCULATORS;
  return AVAILABLE_CALCULATORS.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.keywords.some((k) => k.toLowerCase().includes(q)) ||
      (c.aliases && c.aliases.some((a) => a.toLowerCase().includes(q)))
  );
}

// Precomputed Homepage Category Pills with Live Counts (Zero per-request overhead)
const preferredCategoryOrder = ['Finance', 'Construction', 'Health', 'Math', 'General', 'Free Online Tools', 'Image Tools', 'PDF Tools', 'Compiler Tools', 'Time Table Tools'];
export const PRECOMPUTED_CATEGORY_PILLS = [...categories]
  .sort((a, b) => {
    const idxA = preferredCategoryOrder.indexOf(a.name);
    const idxB = preferredCategoryOrder.indexOf(b.name);
    return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
  })
  .map((cat) => ({
    name: cat.name,
    path: cat.path,
    count: calculatorsByCategoryMap.get(cat.name.toLowerCase())?.length || 0,
  }));

// Precomputed Focused 8 Popular Calculators for Homepage
const homePopularSlugs = [
  'emi-calculator',
  'sip-calculator',
  'income-tax-calculator',
  'sleep-calculator',
  'age-calculator',
  'percentage-calculator',
  'concrete-calculator',
  'pdf-compress',
];
export const PRECOMPUTED_HOME_POPULAR_CALCULATORS = homePopularSlugs
  .map((slug) => getCalculatorBySlug(slug))
  .filter(Boolean) as Calculator[];

// Pre-serialized client-side search dataset for instant zero-CPU inline delivery
export const STATIC_SEARCH_DATA_JSON = JSON.stringify(
  AVAILABLE_CALCULATORS.map((c) => ({
    name: c.name,
    category: c.category,
    desc: c.description,
    path: c.path,
    slug: c.slug,
    keywords: c.keywords || [],
    aliases: c.aliases || [],
  }))
);
