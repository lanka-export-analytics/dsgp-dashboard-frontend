import React, { useEffect, useRef, useId } from 'react';
import { Link } from 'react-router-dom';
import { CRITERIA, DEMO, fmt, totalWeight, validWeights, REGIONS, PRODUCTS, getProduct } from '../src/services/dashboardData';
import { WORLD_PATHS } from '../src/services/worldPaths';
export const BASE = '/dashboard';
export const path = (part = '') => `${BASE}${part ? '/' + part : ''}`;
const shapes = { overview: <>
  <rect x="3" y="3" width="7" height="7" rx="1"/>
  <rect x="14" y="3" width="7" height="7" rx="1"/>
  <rect x="3" y="14" width="7" height="7" rx="1"/>
  <rect x="14" y="14" width="7" height="7" rx="1"/>
</>, globe: <>
  <circle cx="12" cy="12" r="9"/>
  <ellipse cx="12" cy="12" rx="4" ry="9"/>
  <path d="M3 12h18M5 7h14M5 17h14"/>
</>, box: <>
  <path d="m12 3 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8M7.5 5.5l9 5"/>
</>, compare: <>
  <rect x="3" y="4" width="18" height="16" rx="2"/>
  <path d="M9 4v16m6-16v16"/>
</>, shield: <>
  <path d="M12 2 4 5v7c0 5 4 8 8 10 4-2 8-5 8-10V5z"/>
  <path d="m9 12 2 2 4-5"/>
</>, report: <>
  <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>
</>, bookmark: <path d="M6 3h12v18l-6-4-6 4z"/>, help: <>
  <circle cx="12" cy="12" r="9"/>
  <path d="M9 9a3 3 0 1 1 4 2.8c-1 .6-1 1.2-1 2.2m0 3h.01"/>
</>, user: <>
  <circle cx="12" cy="8" r="4"/>
  <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
</>, settings: <>
  <path d="m10 2-1 3-3 1-3 3 1 3-1 3 3 3 3 1 1 3h4l1-3 3-1 3-3-1-3 1-3-3-3-3-1-1-3z"/>
  <circle cx="12" cy="12" r="3"/>
</>, bell: <>
  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>
</>, search: <>
  <circle cx="10.5" cy="10.5" r="6.5"/>
  <path d="m16 16 5 5"/>
</>, arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>, back: <path d="M20 12H5m6-6-6 6 6 6"/>, chevron: <path d="m9 6 6 6-6 6"/>, down: <path d="m6 9 6 6 6-6"/>, check: <path d="m5 12 4 4L19 6"/>, plus: <path d="M12 5v14M5 12h14"/>, download: <>
  <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>
</>, info: <>
  <circle cx="12" cy="12" r="9"/>
  <path d="M12 11v6m0-10h.01"/>
</>, alert: <>
  <path d="m12 3 10 18H2zM12 9v5m0 3h.01"/>
</>, filter: <>
  <path d="M4 6h16M7 12h10M10 18h4"/>
</>, chart: <>
  <path d="M3 3v18h18M7 16l4-6 4 3 5-8"/>
</>, menu: <path d="M3 6h18M3 12h18M3 18h18"/>, close: <path d="m6 6 12 12M6 18 18 6"/>, logout: <>
  <path d="M10 4H4v16h6M9 12h12m-4-4 4 4-4 4"/>
</>, refresh: <>
  <path d="M20 11a8 8 0 1 0-2 6m2-12v6h-6"/>
</>, clock: <>
  <circle cx="12" cy="12" r="9"/>
  <path d="M12 6v6l4 2"/>
</>, edit: <>
  <path d="m4 16 12-12 4 4L8 20H4zM13 7l4 4"/>
</>, trash: <>
  <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7"/>
</>, lock: <>
  <rect x="5" y="10" width="14" height="11" rx="2"/>
  <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
</>, external: <>
  <path d="M13 3h8v8m0-8-10 10M19 13v8H3V5h8"/>
</> };
export function Icon({ name, size = 18, className = '' }) { return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  {shapes[name] || shapes.info}
</svg>; }
export function Button({ children, variant = 'primary', icon, to, className = '', type = 'button', ...props }) { const c = `le-btn le-btn--${variant} ${className}`; return to && !props.disabled ? <Link className={c} to={to} {...props}>
  {icon && <Icon name={icon}/>}
  <span>
    {children}
  </span>
</Link> : <button type={type} className={c} {...props}>
  {icon && <Icon name={icon}/>}
  <span>
    {children}
  </span>
</button>; }
export function Card({ title, description, action, children, className = '', ...rest }) { return <section className={`le-card ${className}`} {...rest}>
  {(title || description || action) && <header className="le-card-head">
    <div>
      {title && <h2>
        {title}
      </h2>}
      {description && <p>
        {description}
      </p>}
    </div>
    {action && <div className="le-card-action">
      {action}
    </div>}
  </header>}
  {children}
</section>; }
export function Badge({ children, tone = 'neutral' }) { return <span className={`le-badge le-badge--${tone}`}>
  {children}
</span>; }
export function PageHeader({ kicker, title, description, action, children }) { return <>
  <div className="le-demo">
    <Icon name="info" size={17}/>
    <strong>
      {DEMO.label}
    </strong>
    <span>For exploration only · verify before exporting</span>
  </div>
  <div className="le-page-heading">
    <div>
      <div className="le-kicker">
        {kicker}
      </div>
      <h1>
        {title}
      </h1>
      <p>
        {description}
      </p>
    </div>
    {action && <div className="le-heading-actions">
      {action}
    </div>}
  </div>
  {children}
</>; }
export function Notice({ children, title, tone = 'neutral' }) { return <div className={`le-notice le-notice--${tone}`}>
  <Icon name={tone === 'warning' ? 'alert' : 'info'} size={20}/>
  <div>
    {title && <strong>
      {title}
    </strong>}
    <div>
      {children}
    </div>
  </div>
</div>; }
export function Field({ label, help, children }) { return <label className="le-field">
  <span>
    {label}
  </span>
  {children}
  {help && <small>
    {help}
  </small>}
</label>; }
export function Select({ children, ...props }) { return <select className="le-input" {...props}>
  {children}
</select>; }
export function Input(props) { return <input className="le-input" {...props}/>; }
export function Search({ value, onChange, placeholder = 'Search…', label = 'Search' }) { return <div className="le-search">
  <Icon name="search"/>
  <input aria-label={label} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}/>
  {value && <button type="button" aria-label="Clear search" onClick={() => onChange('')}>
    <Icon name="close" size={16}/>
  </button>}
</div>; }
export function ProductSelect({ value, onChange }) { return <Select value={value} onChange={e => onChange(e.target.value)}>
  {PRODUCTS.map(p => <option key={p.id} value={p.id}>
    {p.name}
  </option>)}
</Select>; }
export function RegionSelect({ value, onChange }) { return <Select value={value} onChange={e => onChange(e.target.value)}>
  {['All regions', ...REGIONS].map(r => <option key={r}>
    {r}
  </option>)}
</Select>; }
export function Score({ score }) { return <div className="le-score">
  <strong>
    {score == null ? '—' : fmt(score)}
  </strong>
  <span>
    {score == null ? '' : '/100'}
  </span>
</div>; }
export function Progress({ value, tone = 'green', label }) { return <div className={`le-progress le-progress--${tone}`} role="progressbar" aria-label={label || 'Score'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value ?? 0}>
  <span style={{ width: `${Math.max(0, Math.min(100, value ?? 0))}%` }}/>
</div>; }
export function Country({ market, sub = true }) { return <div className="le-country">
  <span className="le-flag" aria-hidden="true">
    {market.flag}
  </span>
  <div>
    <strong>
      {market.name}
    </strong>
    {sub && <small>
      {market.region}
    </small>}
  </div>
</div>; }
export function Empty({ title = 'Nothing to show yet', description = 'Try changing your filters.', action }) { return <div className="le-empty">
  <div className="le-empty-icon">
    <Icon name="search" size={24}/>
  </div>
  <h3>
    {title}
  </h3>
  <p>
    {description}
  </p>
  {action}
</div>; }
export function Metric({ label, value, caption, icon = 'chart', tone = 'green' }) { return <div className="le-metric">
  <div className="le-metric-top">
    <span>
      {label}
    </span>
    <div className={`le-iconbox le-iconbox--${tone}`}>
      <Icon name={icon}/>
    </div>
  </div>
  <strong>
    {value}
  </strong>
  <small>
    {caption}
  </small>
</div>; }
export function Table({ headers, children }) { return <div className="le-table-wrap">
  <table className="le-table">
    <thead>
      <tr>
        {headers.map((h, i) => <th scope="col" key={i}>
          {h}
        </th>)}
      </tr>
    </thead>
    <tbody>
      {children}
    </tbody>
  </table>
</div>; }
export function WeightEditor({ weights, onChange, onReset, readOnly = false }) { const total = totalWeight(weights); return <div className="le-weights">
  {CRITERIA.map(c => <div className="le-weight-row" key={c.key}>
    <div>
      <strong>
        {c.label}
      </strong>
      <small>
        {c.description}
      </small>
    </div>
    <input aria-label={`${c.label} weight`} type="range" min="0" max="100" step="1" disabled={readOnly} value={weights[c.key]} onChange={e => onChange({ ...weights, [c.key]: Number(e.target.value) })} style={{ '--fill': `${weights[c.key]}%` }}/>
    <label className="le-weight-value">
      <input aria-label={`${c.label} percentage`} type="number" min="0" max="100" disabled={readOnly} value={weights[c.key]} onChange={e => onChange({ ...weights, [c.key]: Math.max(0, Math.min(100, Number(e.target.value))) })}/>
      <span>%</span>
    </label>
  </div>)}
  <div className={`le-weight-total ${validWeights(weights) ? 'le-valid' : 'le-invalid'}`}>
    <div><Icon name={validWeights(weights) ? 'check' : 'alert'}/> <strong>Total weight: {fmt(total)}%</strong><span>
      {validWeights(weights) ? 'All criteria balanced' : 'Weights must total 100%.'}
    </span></div>
    {onReset && <button type="button" className="le-text-btn" onClick={onReset}>Reset defaults</button>}
  </div>
</div>; }
export function TrendChart({ values, label = 'Import value', color = '#16845d', years = ['2018', '2019', '2020', '2021', '2022', '2023'], min, max }) { const id = useId().replace(/:/g, ''); const w = 620, h = 230, pad = 35, top = 18, low = min ?? Math.floor(Math.min(...values) * .8 / 10) * 10, high = max ?? (Math.ceil(Math.max(...values) * 1.1 / 10) * 10 || 1); const x = i => pad + i * (w - pad * 2) / (values.length - 1 || 1), y = v => h - pad - (v - low) / (high - low || 1) * (h - pad - top); const points = values.map((v, i) => `${x(i)},${y(v)}`).join(' '); return <div className="le-chart">
  <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${label}: ${values.join(', ')}`}>
    <defs>
      <linearGradient id={`area-${id}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity=".22"/>
        <stop offset="100%" stopColor={color} stopOpacity=".02"/>
      </linearGradient>
    </defs>
    {[0, 1, 2, 3].map(i => { let v = low + (high - low) * i / 3; return <g key={i}>
      <line x1={pad} y1={y(v)} x2={w - pad} y2={y(v)} stroke="#e2e9e5" strokeDasharray="4 4"/>
      <text x={pad - 7} y={y(v) + 4} textAnchor="end" fill="#77858d" fontSize="11">
        {Math.round(v)}
      </text>
    </g>; })}
    <polygon points={`${x(0)},${h - pad} ${points} ${x(values.length - 1)},${h - pad}`} fill={`url(#area-${id})`}/>
    <polyline points={points} stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
    {values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="4" fill="white" stroke={color} strokeWidth="2">
      <title>{years[i]}: {v}</title>
    </circle>)}
    {years.map((v, i) => <text key={i} x={x(i)} y={h - 10} textAnchor="middle" fill="#77858d" fontSize="11">
      {v}
    </text>)}
  </svg>
</div>; }
const loc = { usa: [-98, 39], germany: [10, 51], japan: [138, 37], uae: [54, 24], uk: [-3, 54], india: [78, 22], australia: [134, -25], singapore: [104, 1], canada: [-106, 56] };
export function MarketMap({ markets, selected, onSelect }) {
    return <div className="le-map">
      <svg viewBox="0 0 900 350" role="img" aria-label="Illustrative world market map with selectable destination points">
        <g fill="#dbe7df" stroke="#f7faf8" strokeWidth=".65">
          {WORLD_PATHS.map((d, i) => <path d={d} key={i}/>)}
        </g>
        {markets.map(m => {
            const xy = loc[m.id];
            if (!xy)
                return null;
            const x = (xy[0] + 180) * 2.5, y = (83 - xy[1]) * 2.5;
            return <g key={m.id} role="button" tabIndex="0" aria-label={`Select ${m.name}`} onClick={() => onSelect(m.id)} onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelect(m.id);
                    }
                }} className="le-map-point">
          <circle cx={x} cy={y} r={selected === m.id ? 14 : 10} fill="#16845d" opacity=".18"/>
          <circle cx={x} cy={y} r={selected === m.id ? 7 : 5} fill={selected === m.id ? '#124d3b' : '#16845d'} stroke="white" strokeWidth="2"/>
          <title>{m.name} · {m.score == null ? 'No score' : fmt(m.score) + '/100'}</title>
        </g>;
        })}
      </svg>
      <div className="le-map-legend"><i /> Available demo markets <span>Click a marker to inspect the market</span></div>
    </div>;
}
export function AnalysisSteps({ active = 1 }) { return <div className="le-steps">
  {['Choose product', 'Set criteria', 'Review rankings', 'Save & export'].map((s, i) => <div className={`le-step ${i + 1 === active ? 'is-active' : i + 1 < active ? 'is-done' : ''}`} key={s}>
    <span>
      {i + 1 < active ? <Icon name="check" size={15}/> : i + 1}
    </span>
    <strong>
      {s}
    </strong>
  </div>)}
</div>; }
export function Dialog({ title, children, onClose, footer }) {
    const modal = useRef(null);
    const closeRef = useRef(onClose);
    closeRef.current = onClose;
    useEffect(() => {
        const previous = document.activeElement;
        const node = modal.current;
        const focusable = () => Array.from(node?.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]') || []).filter(el => !el.hidden);
        if (!node?.contains(document.activeElement))
            focusable()[0]?.focus();
        const onKey = e => {
            if (e.key === 'Escape')
                closeRef.current?.();
            if (e.key === 'Tab') {
                const items = focusable();
                if (!items.length)
                    return;
                const first = items[0], last = items.at(-1);
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
                else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener('keydown', onKey);
        const old = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = old; previous?.focus?.(); };
    }, []);
    return <div className="le-modal-overlay" onClick={onClose}>
      <section ref={modal} className="le-modal" role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}>
        <header>
          <h2>
            {title}
          </h2>
          <button type="button" className="le-icon-btn" aria-label="Close dialog" onClick={onClose}>
            <Icon name="close"/>
          </button>
        </header>
        {children}
        {footer && <footer>
          {footer}
        </footer>}
      </section>
    </div>;
}
export function ProductChip({ productId }) { const p = getProduct(productId); return <Badge tone="green">{p.name} · HS {p.hs}</Badge>; }

