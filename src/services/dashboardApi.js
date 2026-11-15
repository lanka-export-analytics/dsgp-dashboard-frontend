import { MARKETS, PRODUCTS, rankMarkets, sensitivity } from './dashboardData';
/** Replace these methods with calls to your own backend. Page components use this interface. */
export const dashboardApi = {
    async getProducts() { return PRODUCTS; },
    async getMarkets() { return MARKETS; },
    async getMarket(id) { return MARKETS.find(m => m.id === id) || null; },
    async runAnalysis(params) { return { ...params, rows: rankMarkets(params), sensitivity: sensitivity(params), isDemo: true, referenceYear: 2023 }; },
};
/** Example implementation pattern for your backend adapter (not called in demo mode). */
export async function request(path, { method = 'GET', body, signal } = {}) {
    const base = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
    const response = await fetch(`${base}${path}`, { method, signal, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    if (!response.ok)
        throw new Error(`Request failed (${response.status})`);
    return response.json();
}
