import { useEffect, useState, useCallback } from 'react';
import { DashboardContext } from './dashboardState';
import { DEFAULT_SETTINGS, DEFAULT_PROFILE } from './dashboardPreferences';
const STORE = 'lankaexport-v2';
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
        catch (error) {
            console.error('Unable to save workspace preferences.', error);
        }
    }, [key, value]);
    return [value, setValue];
}
export function DashboardProvider({ children }) {
    const [settings, setSettings] = useStored('settings', DEFAULT_SETTINGS);
    const [profile, setProfile] = useStored('profile', DEFAULT_PROFILE);
    const [notice, setNotice] = useState('');
    const notify = useCallback(message => setNotice(message), []);
    useEffect(() => {
        if (!notice)
            return;
        const t = setTimeout(() => setNotice(''), 4200);
        return () => clearTimeout(t);
    }, [notice]);
    const value = { settings, setSettings, profile, setProfile, notice, notify, setNotice };
    return <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>;
}

