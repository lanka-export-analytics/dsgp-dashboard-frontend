import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_SETTINGS, DEFAULT_PROFILE, DEFAULT_WEIGHTS, validWeights } from './dashboardData';
import { dashboardApi } from './dashboardApi';
const Context = createContext(null);
const STORE = 'lankaexport-demo-v1';
function read(key, fallback) {
    try {
        const v = localStorage.getItem(`${STORE}:${key}`);
        return v ? JSON.parse(v) : fallback;
    }
    catch {
        return fallback;
    }
}
function useStored(key, fallback) {
    const [value, setValue] = useState(() => read(key, fallback));
    useEffect(() => {
        try {
            localStorage.setItem(`${STORE}:${key}`, JSON.stringify(value));
        }
        catch { }
    }, [key, value]);
    return [value, setValue];
}
export function DashboardProvider({ children }) {
    const [settings, setSettings] = useStored('settings', DEFAULT_SETTINGS);
    const [profile, setProfile] = useStored('profile', DEFAULT_PROFILE);
    const [saved, setSaved] = useStored('saved', []);
    const [analysis, setStoredAnalysis] = useStored('analysis', { productId: settings.productId || 'cinnamon', weights: { ...DEFAULT_WEIGHTS, ...settings.weights }, region: settings.region || 'All regions' });
    const [compareIds, setCompareIds] = useStored('compare', ['germany', 'usa']);
    const [notice, setNotice] = useState('');
    const [result, setResult] = useState(() => analysis.snapshot || null);
    const [loading, setLoading] = useState(!analysis.snapshot), [error, setError] = useState('');
    const [refresh, setRefresh] = useState(0);
    const notify = useCallback(message => setNotice(message), []);
    useEffect(() => {
        if (!notice)
            return;
        const t = setTimeout(() => setNotice(''), 4200);
        return () => clearTimeout(t);
    }, [notice]);
    useEffect(() => {
        let alive = true;
        setError('');
        if (analysis.snapshot) {
            setResult(analysis.snapshot);
            setLoading(false);
            return;
        }
        setLoading(true);
        dashboardApi.runAnalysis({ productId: analysis.productId, weights: analysis.weights, region: analysis.region }).then(data => {
            if (alive)
                setResult(data);
        }).catch(e => {
            if (alive) {
                setError(e.message || 'Unable to load analysis');
                setResult(null);
            }
        }).finally(() => {
            if (alive)
                setLoading(false);
        });
        return () => { alive = false; };
    }, [analysis, refresh]);
    const rows = result?.rows || [];
    const setAnalysis = useCallback(next => { setResult(next.snapshot || null); setLoading(!next.snapshot); setError(''); setStoredAnalysis(next); }, [setStoredAnalysis]);
    useEffect(() => {
        if (!result || loading)
            return;
        const allowed = new Set(result.rows.filter(m => m.eligible).map(m => m.id));
        setCompareIds(ids => { const next = ids.filter(id => allowed.has(id)); return next.length === ids.length ? ids : next; });
    }, [result, loading, setCompareIds]);
    const saveAnalysis = useCallback((name) => {
        if (!validWeights(analysis.weights) || loading || error || !result)
            return;
        const item = { id: globalThis.crypto?.randomUUID?.() || String(Date.now()), name, createdAt: new Date().toISOString(), productId: analysis.productId, weights: { ...analysis.weights }, region: analysis.region, snapshot: result };
        setSaved(s => [item, ...s]);
        notify('Analysis saved to your workspace.');
        return item;
    }, [analysis, result, loading, error, setSaved, notify]);
    const openSaved = useCallback(item => setAnalysis({ productId: item.productId, weights: item.weights, region: item.region, snapshot: item.snapshot }), [setAnalysis]);
    const toggleCompare = useCallback(id => setCompareIds(ids => { const valid = ids.filter(v => rows.some(m => m.id === v && m.eligible)); return valid.includes(id) ? valid.filter(v => v !== id) : valid.length < 3 && rows.some(m => m.id === id && m.eligible) ? [...valid, id] : valid; }), [setCompareIds, rows]);
    const value = { settings, setSettings, profile, setProfile, saved, setSaved, analysis, setAnalysis, rows, result, loading, error, retry: () => setRefresh(v => v + 1), compareIds, setCompareIds, toggleCompare, saveAnalysis, openSaved, notice, notify, setNotice };
    return <Context.Provider value={value}>
      {children}
    </Context.Provider>;
}
export function useDashboard() {
    const value = useContext(Context);
    if (!value)
        throw new Error('Dashboard pages must be rendered inside DashboardProvider');
    return value;
}

