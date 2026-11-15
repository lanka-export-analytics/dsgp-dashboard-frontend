import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Icon, path, Button } from '../../UI/DashboardUI';
import { useDashboard } from '../../services/DashboardContext';
import { DEMO } from '../../services/dashboardData';
import '../../UI/dashboard.css';
const nav = [['Overview', '', 'overview'], ['Market Explorer', 'markets', 'globe'], ['Product Analysis', 'products', 'box'], ['Country Comparison', 'compare', 'compare'], ['Risk & Trade Barriers', 'risk', 'shield'], ['Reports & Exports', 'reports', 'report'], ['Saved Analyses', 'saved', 'bookmark']];
const account = [['Help & Guidance', 'help', 'help'], ['User Profile', 'profile', 'user'], ['Settings', 'settings', 'settings']];
function activeSection(loc) {
    const tail = loc.pathname.replace(/^\/dashboard\/?/, '').split('/')[0];
    if (tail === 'rankings')
        return 'products';
    if (tail === 'country')
        return 'markets';
    return tail;
}
export default function DashboardLayout() { const [collapsed, setCollapsed] = useState(false), [mobile, setMobile] = useState(false), [alerts, setAlerts] = useState(false); const loc = useLocation(), navigate = useNavigate(), { profile, notice, setNotice } = useDashboard(); useEffect(() => { window.scrollTo(0, 0); setAlerts(false); }, [loc.pathname]); const current = activeSection(loc); const currentTitle = [...nav, ...account].find(x => x[1] === current)?.[0] || 'Overview'; const initials = profile.name.trim().split(/\s+/).map(s => s[0]).join('').slice(0, 2).toUpperCase() || 'NP'; const links = items => items.map(([label, route, icon]) => <NavLink key={label} to={path(route)} end={route === ''} className={`le-nav-item ${current === route ? 'is-active' : ''}`} onClick={() => setMobile(false)} aria-current={current === route ? 'page' : undefined} title={collapsed ? label : undefined}>
  <Icon name={icon}/>
  <span>
    {label}
  </span>
</NavLink>); return <div className={`le-app ${collapsed ? 'le-collapsed' : ''} ${mobile ? 'le-mobile-open' : ''}`}>
  <a className="le-skip" href="#le-main">Skip to content</a>
  {mobile && <button className="le-mobile-overlay" aria-label="Close navigation" onClick={() => setMobile(false)}/>}
  <aside className="le-sidebar">
    <Link to={path()} className="le-brand" onClick={() => setMobile(false)}>
      <div className="le-brandmark">
        <Icon name="chart" size={22}/>
      </div>
      <div>
        <strong>LankaExport</strong>
        <small>INTELLIGENCE</small>
      </div>
    </Link>
    <div className="le-workspace">
      <Icon name="box"/>
      <span>Exporter workspace</span>
      <Icon name="down" size={13}/>
    </div>
    <nav aria-label="Main navigation" className="le-nav">
      {links(nav)}
    </nav>
    <div className="le-sidebar-guide">
      <strong>A clearer next step</strong>
      <p>Compare the signals. Verify the details. Export with confidence.</p>
      <Link to={path('help')}>Read the getting-started guide <Icon name="external" size={12}/></Link>
    </div>
    <div className="le-account-nav">
      <nav aria-label="Account navigation" className="le-nav">
        {links(account)}
      </nav>
      <button className="le-nav-item le-collapse-btn" onClick={() => setCollapsed(v => !v)} aria-expanded={!collapsed}>
        <Icon name="compare"/>
        <span>
          {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        </span>
      </button>
    </div>
  </aside>
  <div className="le-workspace-main">
    <header className="le-header">
      <div className="le-breadcrumb">
        <button className="le-icon-btn le-mobile-toggle" aria-label="Open navigation" onClick={() => setMobile(true)}>
          <Icon name="menu"/>
        </button>
        <span>Workspace</span>
        <Icon name="chevron" size={14}/>
        <strong>
          {currentTitle}
        </strong>
      </div>
      <div className="le-header-right">
        <span className="le-snapshot">Demo snapshot · {DEMO.snapshot}</span>
        <div className="le-alert-wrap">
          <button className="le-icon-btn" aria-label="Notifications" aria-expanded={alerts} onClick={() => setAlerts(v => !v)}>
            <Icon name="bell"/>
          </button>
          {alerts && <div className="le-popover">
            <strong>Notifications</strong>
            <p>No new notifications. This is a demo workspace.</p>
            <Button variant="secondary" to={path('settings')} onClick={() => setAlerts(false)}>Notification preferences</Button>
          </div>}
        </div>
        <Link to={path('profile')} className="le-avatar le-avatar--small" aria-label="Open user profile">
          {profile.avatar ? <img src={profile.avatar} alt=""/> : initials}
        </Link>
      </div>
    </header>
    <main id="le-main" className="le-main">
      <Outlet />
    </main>
  </div>
  {notice && <div role="status" className="le-toast">
    <Icon name="check"/>
    <span>
      {notice}
    </span>
    <button aria-label="Dismiss notification" className="le-icon-btn" onClick={() => setNotice('')}>
      <Icon name="close" size={16}/>
    </button>
  </div>}
</div>; }

