export const BASE = '/dashboard';
export const path = (part = '') => `${BASE}${part ? `/${part}` : ''}`;
