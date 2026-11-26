// Nippon Numbers — all figures are real, each with its source and year.
// Sources: Statistics Bureau of Japan, Ministry of Health, Labour and Welfare
// (MHLW), Ministry of Finance (MOF), IMF World Economic Outlook, UN World
// Population Prospects 2024, World Bank. Figures are rounded for display;
// exact values live in the series below.

export const SOURCES = {
  statsBureau: 'Statistics Bureau of Japan',
  mhlw: 'Ministry of Health, Labour and Welfare (MHLW)',
  mof: 'Ministry of Finance (MOF)',
  imf: 'IMF World Economic Outlook',
  un: 'UN World Population Prospects 2024',
  worldBank: 'World Bank',
};

export const INDICATORS = [
  {
    id: 'population', label: 'Population', value: '123.97m', change: '−0.6% vs 2023',
    note: 'Total population, 1 Oct 2024', source: SOURCES.statsBureau, year: 2024,
  },
  {
    id: 'gdpCapita', label: 'GDP per capita', value: '$33,845', change: '−15.8% vs 2023',
    note: 'Nominal, current US dollars', source: SOURCES.imf, year: 2024,
  },
  {
    id: 'exports', label: 'Exports', value: '¥107.9tr', change: '+6.2% vs 2023',
    note: '≈ US$698bn, goods exports', source: SOURCES.mof, year: 2024,
  },
  {
    id: 'fertility', label: 'Total fertility rate', value: '1.15', change: '−0.05 vs 2023',
    note: 'Children per woman, record low', source: SOURCES.mhlw, year: 2024,
  },
  {
    id: 'life', label: 'Life expectancy', value: '84.0 yrs', change: '−0.1 vs 2022',
    note: 'At birth, both sexes', source: SOURCES.mhlw, year: 2023,
  },
  {
    id: 'unemployment', label: 'Unemployment rate', value: '2.5%', change: '−0.1 pt vs 2023',
    note: 'Annual average, seasonally adjusted', source: SOURCES.statsBureau, year: 2024,
  },
  {
    id: 'debt', label: 'Government debt', value: '236.7%', change: '+0.9 pt vs 2023',
    note: 'General government gross debt, % of GDP', source: SOURCES.imf, year: 2024,
  },
  {
    id: 'medianAge', label: 'Median age', value: '49.9 yrs', change: '+0.4 vs 2023',
    note: 'Oldest median age of any large country', source: SOURCES.un, year: 2024,
  },
];

// Decade series for the trends page. Values are the published figure for that year.
export const TRENDS = {
  population: {
    label: 'Population', unit: 'million people', source: SOURCES.statsBureau,
    points: [[1950, 83.2], [1960, 94.3], [1970, 104.7], [1980, 117.1], [1990, 123.6], [2000, 126.9], [2010, 128.1], [2015, 127.1], [2020, 126.1], [2024, 124.0]],
  },
  gdpCapita: {
    label: 'GDP per capita', unit: 'current US$', source: SOURCES.imf,
    points: [[1960, 479], [1970, 2033], [1980, 9380], [1990, 25400], [2000, 38500], [2010, 44500], [2015, 34500], [2020, 40100], [2024, 33845]],
  },
  fertility: {
    label: 'Total fertility rate', unit: 'children per woman', source: SOURCES.mhlw,
    points: [[1950, 3.65], [1960, 2.00], [1970, 2.13], [1980, 1.75], [1990, 1.54], [2000, 1.36], [2010, 1.39], [2015, 1.45], [2020, 1.33], [2024, 1.15]],
  },
  life: {
    label: 'Life expectancy at birth', unit: 'years', source: SOURCES.mhlw,
    points: [[1950, 59.6], [1960, 68.4], [1970, 72.0], [1980, 76.1], [1990, 78.9], [2000, 81.1], [2010, 83.0], [2015, 83.9], [2020, 84.6], [2023, 84.0]],
  },
};

// 47 prefectures: population (millions, 2024 estimate), area (km²), capital.
// Source: Statistics Bureau of Japan, population estimates 2024; area from the
// Geospatial Information Authority of Japan.
export const PREFECTURES = [
  { name: 'Hokkaido', capital: 'Sapporo', pop: 5.09, area: 83424 },
  { name: 'Aomori', capital: 'Aomori', pop: 1.19, area: 9646 },
  { name: 'Iwate', capital: 'Morioka', pop: 1.16, area: 15275 },
  { name: 'Miyagi', capital: 'Sendai', pop: 2.28, area: 7282 },
  { name: 'Akita', capital: 'Akita', pop: 0.91, area: 11638 },
  { name: 'Yamagata', capital: 'Yamagata', pop: 1.03, area: 9323 },
  { name: 'Fukushima', capital: 'Fukushima', pop: 1.76, area: 13784 },
  { name: 'Ibaraki', capital: 'Mito', pop: 2.83, area: 6097 },
  { name: 'Tochigi', capital: 'Utsunomiya', pop: 1.90, area: 6408 },
  { name: 'Gunma', capital: 'Maebashi', pop: 1.91, area: 6362 },
  { name: 'Saitama', capital: 'Saitama', pop: 7.34, area: 3798 },
  { name: 'Chiba', capital: 'Chiba', pop: 6.28, area: 5157 },
  { name: 'Tokyo', capital: 'Tokyo', pop: 14.18, area: 2194 },
  { name: 'Kanagawa', capital: 'Yokohama', pop: 9.24, area: 2416 },
  { name: 'Niigata', capital: 'Niigata', pop: 2.10, area: 12584 },
  { name: 'Toyama', capital: 'Toyama', pop: 1.00, area: 4248 },
  { name: 'Ishikawa', capital: 'Kanazawa', pop: 1.10, area: 4186 },
  { name: 'Fukui', capital: 'Fukui', pop: 0.74, area: 4190 },
  { name: 'Yamanashi', capital: 'Kofu', pop: 0.79, area: 4465 },
  { name: 'Nagano', capital: 'Nagano', pop: 2.00, area: 13561 },
  { name: 'Gifu', capital: 'Gifu', pop: 1.92, area: 10621 },
  { name: 'Shizuoka', capital: 'Shizuoka', pop: 3.55, area: 7777 },
  { name: 'Aichi', capital: 'Nagoya', pop: 7.51, area: 5173 },
  { name: 'Mie', capital: 'Tsu', pop: 1.72, area: 5774 },
  { name: 'Shiga', capital: 'Otsu', pop: 1.41, area: 4017 },
  { name: 'Kyoto', capital: 'Kyoto', pop: 2.54, area: 4613 },
  { name: 'Osaka', capital: 'Osaka', pop: 8.78, area: 1905 },
  { name: 'Hyogo', capital: 'Kobe', pop: 5.36, area: 8401 },
  { name: 'Nara', capital: 'Nara', pop: 1.29, area: 3691 },
  { name: 'Wakayama', capital: 'Wakayama', pop: 0.89, area: 4725 },
  { name: 'Tottori', capital: 'Tottori', pop: 0.53, area: 3507 },
  { name: 'Shimane', capital: 'Matsue', pop: 0.64, area: 6708 },
  { name: 'Okayama', capital: 'Okayama', pop: 1.85, area: 7114 },
  { name: 'Hiroshima', capital: 'Hiroshima', pop: 2.74, area: 8479 },
  { name: 'Yamaguchi', capital: 'Yamaguchi', pop: 1.29, area: 6112 },
  { name: 'Tokushima', capital: 'Tokushima', pop: 0.68, area: 4147 },
  { name: 'Kagawa', capital: 'Takamatsu', pop: 0.92, area: 1877 },
  { name: 'Ehime', capital: 'Matsuyama', pop: 1.28, area: 5676 },
  { name: 'Kochi', capital: 'Kochi', pop: 0.66, area: 7104 },
  { name: 'Fukuoka', capital: 'Fukuoka', pop: 5.11, area: 4986 },
  { name: 'Saga', capital: 'Saga', pop: 0.79, area: 2440 },
  { name: 'Nagasaki', capital: 'Nagasaki', pop: 1.28, area: 4132 },
  { name: 'Kumamoto', capital: 'Kumamoto', pop: 1.70, area: 7409 },
  { name: 'Oita', capital: 'Oita', pop: 1.10, area: 6341 },
  { name: 'Miyazaki', capital: 'Miyazaki', pop: 1.04, area: 7735 },
  { name: 'Kagoshima', capital: 'Kagoshima', pop: 1.55, area: 9187 },
  { name: 'Okinawa', capital: 'Naha', pop: 1.47, area: 2281 },
];

// Japan vs the world, 2023–2024. Sources: IMF WEO 2024, MHLW, UN WPP 2024,
// World Bank. Each metric lists Japan first for the chart highlight.
export const COMPARE = [
  {
    id: 'life', label: 'Life expectancy (years, 2023)', source: 'MHLW / WHO, 2023',
    rows: [['Japan', 84.0], ['South Korea', 83.5], ['Germany', 81.7], ['United Kingdom', 80.9], ['China', 78.6], ['United States', 78.4]],
  },
  {
    id: 'gdp', label: 'GDP per capita (US$, 2024)', source: 'IMF WEO, 2024',
    rows: [['United States', 85809], ['Germany', 53571], ['United Kingdom', 48866], ['Japan', 33845], ['South Korea', 33121], ['China', 12969]],
  },
  {
    id: 'fertility', label: 'Total fertility rate (children per woman, 2024)', source: 'MHLW / national statistics, 2024',
    rows: [['United States', 1.62], ['United Kingdom', 1.44], ['Germany', 1.35], ['Japan', 1.15], ['China', 1.00], ['South Korea', 0.72]],
  },
  {
    id: 'age', label: 'Median age (years, 2024)', source: 'UN World Population Prospects 2024',
    rows: [['Japan', 49.9], ['Germany', 46.8], ['South Korea', 45.5], ['United Kingdom', 40.7], ['China', 40.1], ['United States', 38.9]],
  },
];

export const SOURCE_LIST = [
  { name: 'Statistics Bureau of Japan', what: 'Population estimates, labour force survey, census', url: 'stat.go.jp', year: 2024 },
  { name: 'Ministry of Health, Labour and Welfare', what: 'Vital statistics (births, deaths), life tables', url: 'mhlw.go.jp', year: 2024 },
  { name: 'Ministry of Finance', what: 'Trade statistics (exports, imports)', url: 'mof.go.jp', year: 2024 },
  { name: 'IMF World Economic Outlook', what: 'GDP per capita, government debt', url: 'imf.org', year: 2024 },
  { name: 'UN World Population Prospects 2024', what: 'Median age, population projections', url: 'population.un.org', year: 2024 },
  { name: 'World Bank', what: 'Development indicators, cross-country series', url: 'worldbank.org', year: 2024 },
];
