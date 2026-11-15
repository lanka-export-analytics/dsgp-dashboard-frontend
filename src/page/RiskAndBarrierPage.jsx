import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDashboard } from '../services/DashboardContext';
import { fmt, getProduct, DEMO } from '../services/dashboardData';
import { PageHeader, Card, Button, Field, Select, Country, Badge, Metric, Progress, Notice, Table, Icon, Empty, path } from '../../UI/DashboardUI';
import { AnalysisStatus } from '../../UI/AnalysisWidgets';
const checks = ['Confirm your exact HS classification and destination tariff treatment.', 'Check current product-specific non-tariff measures and documentation.', 'Obtain a current freight quote and verify shipping arrangements.', 'Review currency exposure, payment terms and country-level risks.', 'Confirm all information with official authorities or a qualified trade adviser.'];
export default function RiskAndBarrierPage() { const { analysis, rows } = useDashboard(), [params] = useSearchParams(); const [selected, setSelected] = useState(params.get('market') || ''), [filter, setFilter] = useState('All risks'), [checked, setChecked] = useState([]); const m = rows.find(r => r.id === selected) || rows[0]; const visible = rows.filter(r => filter === 'All risks' || r.riskLabel === filter); return <div className="le-page">
  <PageHeader kicker="VERIFY / TRADE BARRIERS" title="Know what needs a closer look." description="Understand tariff costs, non-tariff measures and country risk before making an export decision." action={<Button variant="secondary" to={path('markets')} icon="back">Explore markets</Button>}/>
  <Notice tone="warning" title="Decision support only">Trade requirements may change. All rates, costs and risk labels on this page are illustrative. Verify current requirements with official sources; this dashboard does not provide legal advice.</Notice>
  <Card title="Select a destination" description={`${getProduct(analysis.productId).name} · current analysis scope`}>
    <div className="le-field-grid">
      <Field label="Destination market">
        <Select value={m?.id || ''} onChange={e => { setSelected(e.target.value); setChecked([]); }}>
          {!rows.length && <option value="">No markets available</option>}
          {rows.map(r => <option key={r.id} value={r.id}>
            {r.name}
          </option>)}
        </Select>
      </Field>
      <Field label="Reference period">
        <input className="le-input" value={`${DEMO.referenceYear} · Historical demo`} readOnly/>
      </Field>
    </div>
    <AnalysisStatus />
  </Card>
  {m && <>
    <div className="le-metric-grid">
      <Metric label="Import tariff" value={`${fmt(m.duty, 1)}%`} caption="Illustrative rate, not current duty" icon="shield" tone="amber"/>
      <Metric label="Non-tariff indicator" value={m.indicators.ntm == null ? 'Missing' : `${fmt(m.indicators.ntm)}/100`} caption="Higher score means lower friction" icon="report"/>
      <Metric label="Country risk" value={m.riskLabel} caption="Illustrative classification" icon="globe"/>
      <Metric label="Logistics cost" value={`$${fmt(m.freight)}`} caption="Illustrative estimate, not quote" icon="box"/>
    </div>
    <div className="le-grid-2">
      <Card title="Tariff barriers" description="Identify the import duty signal and what it means.">
        <div className="le-stat-inline">
          <strong>{fmt(m.duty, 1)}%</strong>
          <Badge tone="amber">Demo rate</Badge>
        </div>
        <p className="le-body-text">Import duties can influence the landed cost of your product. The exact rate depends on the HS subheading, origin, applicable preference and current tariff schedule.</p>
        <dl className="le-detail-list">
          <div>
            <dt>Product</dt>
            <dd>
              {getProduct(analysis.productId).name}
            </dd>
          </div>
          <div>
            <dt>HS category</dt>
            <dd>
              {getProduct(analysis.productId).hs}
            </dd>
          </div>
          <div>
            <dt>Reference year</dt>
            <dd>
              {DEMO.referenceYear}
            </dd>
          </div>
        </dl>
        <Notice title="Verify actual tariffs">Consult the destination's official tariff schedule and applicable trade agreements.</Notice>
      </Card>
      <Card title="Non-tariff measures" description="Potential regulatory requirements to investigate.">
        {m.indicators.ntm == null ? <Notice tone="warning" title="Data missing">This indicator is unavailable for the demo market.</Notice> : <>
          <div className="le-stat-inline">
            <strong>{fmt(m.indicators.ntm)}/100</strong>
            <Badge tone="neutral">Access score</Badge>
          </div>
          <Progress value={m.indicators.ntm}/>
        </>}
        <div className="le-check-list">
          {m.barriers.map(b => <div key={b}>
            <Icon name="shield"/>
            {b}
          </div>)}
        </div>
        <p className="le-muted le-small">Illustrative categories only; not a comprehensive or verified list of legal requirements.</p>
      </Card>
    </div>
    <Card title="Country risk and logistics" description="Review the practical risks associated with the destination.">
      <div className="le-risk-grid">
        {[{ label: 'Country risk', value: m.indicators.risk, desc: 'Governance and operating environment' }, { label: 'Exchange-rate risk', value: m.indicators.exchange, desc: 'Currency stability and exposure' }, { label: 'Logistics costs', value: m.indicators.logistics, desc: 'Transport and supply-chain friction' }].map(c => <div className="le-risk-box" key={c.label}>
          <h3>
            {c.label}
          </h3>
          <p>
            {c.desc}
          </p>
          <ScoreLine value={c.value}/>
          <Badge tone={c.value >= 80 ? 'green' : 'amber'}>
            {c.value >= 80 ? 'More favorable' : 'Review further'}
          </Badge>
        </div>)}
      </div>
    </Card>
    <Card title="Market-entry verification checklist" description="Use this checklist for your own due diligence. Completion does not guarantee compliance.">
      <div className="le-checklist-head">
        <strong>{checked.length} of {checks.length} checked</strong>
        <Progress value={checked.length / checks.length * 100}/>
      </div>
      {checks.map((c, i) => <label key={c} className="le-checklist-row">
        <input type="checkbox" checked={checked.includes(i)} onChange={() => setChecked(v => v.includes(i) ? v.filter(x => x !== i) : [...v, i])}/>
        <span>
          {c}
        </span>
      </label>)}
      <Button variant="secondary" onClick={() => setChecked([])} icon="refresh">Reset checklist</Button>
    </Card>
  </>}
  <Card title="Risk overview across markets" description="Compare illustrative risk classifications and data coverage." action={<Field label="Filter">
    <Select value={filter} onChange={e => setFilter(e.target.value)}>
      <option>All risks</option>
      <option>Low</option>
      <option>Moderate</option>
    </Select>
  </Field>}>
    <Table headers={['Destination', 'Tariff (demo)', 'Country risk', 'Non-tariff score', 'Coverage', '']}>
      {visible.map(r => <tr key={r.id}>
        <td>
          <Country market={r}/>
        </td>
        <td>{fmt(r.duty, 1)}%</td>
        <td>
          <Badge tone={r.riskLabel === 'Low' ? 'green' : 'amber'}>
            {r.riskLabel}
          </Badge>
        </td>
        <td>
          {r.indicators.ntm == null ? 'Missing' : `${fmt(r.indicators.ntm)}/100`}
        </td>
        <td>
          <Badge tone={r.eligible ? 'green' : 'amber'}>{r.coverage}%</Badge>
        </td>
        <td>
          <Button variant="ghost" onClick={() => { setSelected(r.id); setChecked([]); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Inspect</Button>
        </td>
      </tr>)}
    </Table>
    {!visible.length && <Empty title="No markets match this filter"/>}
  </Card>
</div>; }
function ScoreLine({ value }) { return <>
  <div className="le-stat-inline">
    <strong>{fmt(value)}/100</strong>
  </div>
  <Progress value={value}/>
</>; }

