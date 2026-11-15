/** Illustrative fixtures ONLY. No real trade statistics are asserted here. */
export const DEMO = { label: 'Illustrative demo data', snapshot: '13 Oct 2026', referenceYear: 2023 };
export const CRITERIA = [
    { key: 'demand', label: 'Market demand', description: 'Import demand and market attractiveness', weight: 30 },
    { key: 'tariffs', label: 'Tariffs', description: 'Lower import duties receive a higher score', weight: 20 },
    { key: 'ntm', label: 'Non-tariff barriers', description: 'Lower regulatory friction receives a higher score', weight: 15 },
    { key: 'logistics', label: 'Logistics costs', description: 'Lower transport friction receives a higher score', weight: 15 },
    { key: 'risk', label: 'Country risk', description: 'Lower country risk receives a higher score', weight: 10 },
    { key: 'exchange', label: 'Exchange-rate risk', description: 'Lower exchange-rate risk receives a higher score', weight: 10 },
];
export const DEFAULT_WEIGHTS = Object.fromEntries(CRITERIA.map(c => [c.key, c.weight]));
export const PRODUCTS = [
    { id: 'cinnamon', name: 'Ceylon Cinnamon', category: 'Spices', hs: '0906', description: 'Cinnamon and cinnamon-tree flowers. Confirm the exact HS subheading before using trade figures.', icon: '🌿' },
    { id: 'tea', name: 'Ceylon Tea', category: 'Tea', hs: '0902', description: 'Tea, whether or not flavoured. Confirm the exact HS subheading for your product.', icon: '🍃' },
    { id: 'coconut', name: 'Coconut Products', category: 'Agriculture', hs: '0801', description: 'Illustrative coconut category; other processed products can use different HS codes.', icon: '🥥' },
];
// All numeric scores and trade amounts below are synthetic demonstration fixtures.
export const MARKETS = [
    { id: 'usa', name: 'United States', code: 'US', flag: '🇺🇸', region: 'North America', capital: 'Washington, DC', demand: 94, tariffs: 75, ntm: 71, logistics: 68, risk: 91, exchange: 88, imports: 245, growth: 8.2, duty: 5.0, freight: 3800, coverage: 100, position: [20, 29], trend: [172, 182, 193, 207, 226, 245], riskLabel: 'Low', barriers: ['Product labelling', 'Food safety documentation', 'Importer requirements'] },
    { id: 'germany', name: 'Germany', code: 'DE', flag: '🇩🇪', region: 'Europe', capital: 'Berlin', demand: 87, tariffs: 93, ntm: 86, logistics: 80, risk: 92, exchange: 91, imports: 186, growth: 6.4, duty: 2.0, freight: 2800, coverage: 100, position: [51, 22], trend: [135, 142, 149, 162, 174, 186], riskLabel: 'Low', barriers: ['Food safety checks', 'Residue limits', 'Product traceability'] },
    { id: 'japan', name: 'Japan', code: 'JP', flag: '🇯🇵', region: 'East Asia', capital: 'Tokyo', demand: 82, tariffs: 76, ntm: 69, logistics: 78, risk: 89, exchange: 65, imports: 142, growth: 4.1, duty: 7.0, freight: 2300, coverage: 100, position: [88, 31], trend: [113, 118, 121, 129, 135, 142], riskLabel: 'Low', barriers: ['Food import notification', 'Quality standards', 'Japanese labelling'] },
    { id: 'uae', name: 'United Arab Emirates', code: 'AE', flag: '🇦🇪', region: 'Middle East', capital: 'Abu Dhabi', demand: 79, tariffs: 89, ntm: 85, logistics: 93, risk: 78, exchange: 90, imports: 115, growth: 11.5, duty: 3.5, freight: 1400, coverage: 100, position: [64, 43], trend: [62, 73, 84, 96, 106, 115], riskLabel: 'Moderate', barriers: ['Food registration', 'Arabic labelling', 'Importer documentation'] },
    { id: 'uk', name: 'United Kingdom', code: 'GB', flag: '🇬🇧', region: 'Europe', capital: 'London', demand: 85, tariffs: 84, ntm: 78, logistics: 77, risk: 87, exchange: 74, imports: 165, growth: 5.9, duty: 4.0, freight: 3000, coverage: 100, position: [47, 21], trend: [126, 132, 138, 149, 157, 165], riskLabel: 'Low', barriers: ['Food import controls', 'Labelling', 'Traceability'] },
    { id: 'india', name: 'India', code: 'IN', flag: '🇮🇳', region: 'South Asia', capital: 'New Delhi', demand: 90, tariffs: 50, ntm: 62, logistics: 95, risk: 67, exchange: 58, imports: 178, growth: 12.3, duty: 15.0, freight: 900, coverage: 100, position: [73, 44], trend: [91, 108, 128, 145, 161, 178], riskLabel: 'Moderate', barriers: ['Import licensing', 'Food safety registration', 'Duties and taxes'] },
    { id: 'australia', name: 'Australia', code: 'AU', flag: '🇦🇺', region: 'Oceania', capital: 'Canberra', demand: 65, tariffs: 88, ntm: 76, logistics: 65, risk: 93, exchange: 75, imports: 81, growth: 5.2, duty: 2.5, freight: 4100, coverage: 100, position: [88, 75], trend: [57, 61, 64, 70, 76, 81], riskLabel: 'Low', barriers: ['Biosecurity requirements', 'Packaging', 'Food labelling'] },
    { id: 'singapore', name: 'Singapore', code: 'SG', flag: '🇸🇬', region: 'Southeast Asia', capital: 'Singapore', demand: 69, tariffs: 98, ntm: 89, logistics: 92, risk: 94, exchange: 90, imports: 72, growth: 8.1, duty: 0.0, freight: 1200, coverage: 100, position: [80, 57], trend: [45, 50, 55, 60, 66, 72], riskLabel: 'Low', barriers: ['Importer registration', 'Food safety requirements', 'Labelling'] },
    { id: 'canada', name: 'Canada', code: 'CA', flag: '🇨🇦', region: 'North America', capital: 'Ottawa', demand: 76, tariffs: 79, ntm: null, logistics: 68, risk: 92, exchange: 80, imports: 98, growth: 3.5, duty: 5.0, freight: 3900, coverage: 83, position: [18, 16], trend: [71, 76, 81, 86, 92, 98], riskLabel: 'Low', barriers: ['Check data coverage before ranking'] },
];
export const REGIONS = [...new Set(MARKETS.map(m => m.region))].sort();
export const DEFAULT_SETTINGS = { productId: 'cinnamon', currency: 'USD', region: 'All regions', language: 'English', weights: DEFAULT_WEIGHTS, period: 'Latest compatible', exportFormat: 'PDF', includeMethodology: true, includeCoverage: true, emailPreferences: 'Account only' };
export const DEFAULT_PROFILE = { name: '', email: '', phone: '', country: 'Sri Lanka', organization: '', role: 'Exporter', productId: 'cinnamon', experience: '' };
export const fmt = (n, d = 0) => Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }) : '—';
export const money = n => '$' + fmt(n, 0);
export const totalWeight = w => CRITERIA.reduce((s, c) => s + Number(w[c.key] || 0), 0);
export const validWeights = w => CRITERIA.every(c => Number.isFinite(Number(w[c.key])) && Number(w[c.key]) >= 0 && Number(w[c.key]) <= 100) && Math.abs(totalWeight(w) - 100) < 0.001;
export const getProduct = id => PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
export const getMarket = id => MARKETS.find(m => m.id === id);
/** This weighted sum is a demonstrative UI model, not the final research model. */
export function rankMarkets({ productId = 'cinnamon', weights = DEFAULT_WEIGHTS, region = 'All regions', markets = MARKETS } = {}) {
    if (!validWeights(weights))
        return [];
    const p = getProduct(productId);
    const rows = markets.filter(m => region === 'All regions' || m.region === region).map(m => {
        const indicators = Object.fromEntries(CRITERIA.map((c, i) => [c.key, m[c.key] == null ? null : Math.max(0, Math.min(100, m[c.key] + (p.id === 'tea' ? ((m.code.charCodeAt(0) + i) % 9) - 4 : p.id === 'coconut' ? ((m.code.charCodeAt(1) + i) % 11) - 5 : 0)))]));
        const eligible = CRITERIA.every(c => indicators[c.key] != null);
        const contributions = Object.fromEntries(CRITERIA.map(c => [c.key, eligible ? indicators[c.key] * Number(weights[c.key]) / 100 : null]));
        const score = eligible ? Object.values(contributions).reduce((a, b) => a + b, 0) : null;
        return { ...m, indicators, contributions, score, eligible };
    });
    const sorted = rows.sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.name.localeCompare(b.name));
    let rank = 0;
    return sorted.map(m => ({ ...m, rank: m.eligible ? ++rank : null }));
}
export function sensitivity({ productId, weights, region = 'All regions' } = {}) {
    const full = rankMarkets({ productId, weights, region });
    const baseline = rankMarkets({ productId, region, weights: { demand: 100, tariffs: 0, ntm: 0, logistics: 0, risk: 0, exchange: 0 } });
    return full.filter(m => m.eligible).map(m => { const b = baseline.find(x => x.id === m.id); return { ...m, baselineRank: b.rank, baselineScore: b.score, change: b.rank - m.rank }; });
}
export const SOURCE_NOTES = [
    { name: 'CEPII BACI / UN Comtrade', use: 'Historical bilateral trade flows and import demand', status: 'Planned production data source' },
    { name: 'ITC / WITS', use: 'Tariffs and market access indicators', status: 'Planned production data source' },
    { name: 'UNCTAD TRAINS', use: 'Non-tariff measures', status: 'Planned production data source' },
    { name: 'World Bank', use: 'Country-level governance, logistics and macroeconomic indicators', status: 'Planned production data source' },
];
