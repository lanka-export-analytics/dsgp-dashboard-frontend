import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const shapes = {
  overview: <>
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/>
  </>,
  globe: <>
    <circle cx="12" cy="12" r="9"/>
    <ellipse cx="12" cy="12" rx="4" ry="9"/>
    <path d="M3 12h18M5 7h14M5 17h14"/>
  </>,
  box: <path d="m12 3 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8M7.5 5.5l9 5"/>,
  compare: <>
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M9 4v16m6-16v16"/>
  </>,
  shield: <>
    <path d="M12 2 4 5v7c0 5 4 8 8 10 4-2 8-5 8-10V5z"/>
    <path d="m9 12 2 2 4-5"/>
  </>,
  report: <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>,
  bookmark: <path d="M6 3h12v18l-6-4-6 4z"/>,
  help: <>
    <circle cx="12" cy="12" r="9"/>
    <path d="M9 9a3 3 0 1 1 4 2.8c-1 .6-1 1.2-1 2.2m0 3h.01"/>
  </>,
  user: <>
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
  </>,
  settings: <>
    <path d="m10 2-1 3-3 1-3 3 1 3-1 3 3 3 3 1 1 3h4l1-3 3-1 3-3-1-3 1-3-3-3-3-1-1-3z"/>
    <circle cx="12" cy="12" r="3"/>
  </>,
  bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  info: <>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 11v6m0-10h.01"/>
  </>,
  alert: <path d="m12 3 10 18H2zM12 9v5m0 3h.01"/>,
  chart: <path d="M3 3v18h18M7 16l4-6 4 3 5-8"/>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  logout: <path d="M10 4H4v16h6M9 12h12m-4-4 4 4-4 4"/>,
  edit: <path d="m4 16 12-12 4 4L8 20H4zM13 7l4 4"/>,
  trash: <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7"/>,
  external: <path d="M13 3h8v8m0-8-10 10M19 13v8H3V5h8"/>,
};

export function Icon({ name, size = 18, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {shapes[name] || shapes.info}
  </svg>;
}

export function Button({ children, variant = 'primary', icon, to, className = '', type = 'button', ...props }) {
  const classes = `le-btn le-btn--${variant} ${className}`;
  const content = <>
    {icon && <Icon name={icon}/>}
    <span>{children}</span>
  </>;

  return to && !props.disabled
    ? <Link className={classes} to={to} {...props}>{content}</Link>
    : <button type={type} className={classes} {...props}>{content}</button>;
}

export function Card({ title, description, action, children, className = '', ...rest }) {
  return <section className={`le-card ${className}`} {...rest}>
    {(title || description || action) && <header className="le-card-head">
      <div>
        {title && <h2>{title}</h2>}
        {description && <p>{description}</p>}
      </div>
      {action && <div className="le-card-action">{action}</div>}
    </header>}
    {children}
  </section>;
}

export function Badge({ children, tone = 'neutral' }) {
  return <span className={`le-badge le-badge--${tone}`}>{children}</span>;
}

export function PageHeader({ kicker, title, description, action, children }) {
  return <>
    <div className="le-page-heading">
      <div>
        <div className="le-kicker">{kicker}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && <div className="le-heading-actions">{action}</div>}
    </div>
    {children}
  </>;
}

export function Notice({ children, title, tone = 'neutral' }) {
  return <div className={`le-notice le-notice--${tone}`}>
    <Icon name={tone === 'warning' ? 'alert' : 'info'} size={20}/>
    <div>
      {title && <strong>{title}</strong>}
      <div>{children}</div>
    </div>
  </div>;
}

export function Field({ label, help, children }) {
  return <label className="le-field">
    <span>{label}</span>
    {children}
    {help && <small>{help}</small>}
  </label>;
}

export function Select({ children, ...props }) {
  return <select className="le-input" {...props}>{children}</select>;
}

export function Input(props) {
  return <input className="le-input" {...props}/>;
}

export function Empty({ title = 'Nothing to show yet', description = 'Try changing your filters.', action }) {
  return <div className="le-empty">
    <div className="le-empty-icon">
      <Icon name="search" size={24}/>
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
    {action}
  </div>;
}

export function DataUnavailablePage({ kicker, title, description }) {
  return <div className="le-page">
    <PageHeader kicker={kicker} title={title} description={description}/>
    <Notice title="Data source not connected">
      Connect a production data source to populate this page.
    </Notice>
    <Empty title="No data available" description="Results will appear here when a data source is configured."/>
  </div>;
}

export function Dialog({ title, children, onClose, footer }) {
  const modal = useRef(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previous = document.activeElement;
    const node = modal.current;
    const focusable = () => Array.from(node?.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]') || []).filter(element => !element.hidden);
    focusable()[0]?.focus();
    const onKeyDown = event => {
      if (event.key === 'Escape')
        closeRef.current?.();
      if (event.key === 'Tab') {
        const items = focusable();
        if (!items.length)
          return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
        else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, []);

  return <div className="le-modal-overlay" onClick={onClose}>
    <section ref={modal} className="le-modal" role="dialog" aria-modal="true" aria-label={title} onClick={event => event.stopPropagation()}>
      <header>
        <h2>{title}</h2>
        <button type="button" className="le-icon-btn" aria-label="Close dialog" onClick={onClose}>
          <Icon name="close"/>
        </button>
      </header>
      {children}
      {footer && <footer>{footer}</footer>}
    </section>
  </div>;
}
