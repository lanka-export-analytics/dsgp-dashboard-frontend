import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../src/services/DashboardContext';
import { CRITERIA, fmt, getProduct, DEMO } from '../src/services/dashboardData';
import { Button, Card, Country, Score, Badge, Table, Progress, Dialog, Field, Input, Empty, Notice, path } from './DashboardUI';
export function AnalysisStatus() {
    const { loading, error, retry } = useDashboard();
    if (error)
        return <Notice title="Could not load analysis" tone="warning">{error} <Button variant="secondary" onClick={retry}>Try again</Button></Notice>;
    if (loading)
        return <div className="le-loading" role="status"><span /> Loading market analysis…</div>;
    return null;
}
export function SaveAnalysisButton({ variant = 'secondary' }) {
    const { analysis, saveAnalysis, loading, error } = useDashboard();
    const [open, setOpen] = useState(false), [name, setName] = useState('');
    return <>
      <Button variant={variant} icon="bookmark" disabled={loading || !!error} onClick={() => { setName(`${getProduct(analysis.productId).name} – market analysis`); setOpen(true); }}>Save analysis</Button>
      {open && <Dialog title="Save analysis" onClose={() => setOpen(false)} footer={<>
        <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
        <Button onClick={() => {
                    if (name.trim()) {
                        saveAnalysis(name.trim());
                        setOpen(false);
                    }
                }} disabled={!name.trim()}>Save analysis</Button>
      </>}>
        <p className="le-muted">Your criteria weights and current data snapshot will be preserved.</p>
        <Field label="Analysis name">
          <Input value={name} onChange={e => setName(e.target.value)} autoFocus maxLength={100}/>
        </Field>
      </Dialog>}
    </>;
}
export function RankingTable({ rows, selectable = false, selected = [], onToggle, showRank = true, limit, emptyDescription = 'Change your filters or start a new analysis.' }) { const visible = limit ? rows.slice(0, limit) : rows; return visible.length ? <Table headers={[...(selectable ? ['Compare'] : []), ...(showRank ? ['Rank'] : []), 'Destination market', 'Market score', 'Import demand', 'Growth', 'Data coverage', '']}>
  {visible.map(m => <tr key={m.id}>
    {selectable && <td>
      <input aria-label={`Compare ${m.name}`} type="checkbox" checked={selected.includes(m.id)} disabled={!m.eligible || (!selected.includes(m.id) && selected.length >= 3)} onChange={() => onToggle(m.id)}/>
    </td>}
    {showRank && <td>
      <span className={`le-rank ${m.rank === 1 ? 'le-rank-first' : ''}`}>
        {m.rank ?? '—'}
      </span>
    </td>}
    <td>
      <Country market={m}/>
    </td>
    <td>
      <Score score={m.score}/>
      <div className="le-score-track">
        <Progress value={m.score}/>
      </div>
    </td>
    <td>${fmt(m.imports)}M</td>
    <td>
      <span className="le-positive">+{fmt(m.growth, 1)}%</span>
    </td>
    <td>
      <Badge tone={m.eligible ? 'green' : 'amber'}>
        {m.eligible ? 'Complete' : 'Incomplete'}
      </Badge>
    </td>
    <td>
      <Button variant="ghost" to={path(`country/${m.id}`)} icon="arrow">Details</Button>
    </td>
  </tr>)}
</Table> : <Empty title="No matching markets" description={emptyDescription}/>; }
export function ScoreBreakdown({ market, weights }) {
    if (!market)
        return <Empty title="Choose an eligible market"/>;
    return <div className="le-breakdown">
      <div className="le-breakdown-total">
        <Country market={market}/>
        <Score score={market.score}/>
        <Badge tone="green">Rank #{market.rank}</Badge>
      </div>
      <div className="le-breakdown-labels">
        <span>Criterion</span>
        <span>Weighted contribution</span>
        <span>Points</span>
      </div>
      {CRITERIA.map(c => <div className="le-contribution" key={c.key}>
        <div>
          <strong>
            {c.label}
          </strong>
          <small>{weights[c.key]}% weight · {fmt(market.indicators[c.key])}/100 indicator</small>
        </div>
        <Progress value={market.contributions[c.key] / (weights[c.key] || 1) * 100}/>
        <strong>{fmt(market.contributions[c.key], 1)} / {weights[c.key]}</strong>
      </div>)}
      <div className="le-muted le-small">Illustrative weighted sum: the normalized indicator score is multiplied by its criterion weight. Contributions sum to the overall score before rounding.</div>
    </div>;
}
export function SensitivityTable({ rows }) { return rows?.length ? <Table headers={['Destination market', 'Demand-only rank', 'Full-model rank', 'Rank movement', 'Full score']}>
  {rows.map(m => <tr key={m.id}>
    <td>
      <Country market={m}/>
    </td>
    <td>#{m.baselineRank}</td>
    <td>
      <strong>#{m.rank}</strong>
    </td>
    <td>
      <Badge tone={m.change > 0 ? 'green' : m.change < 0 ? 'amber' : 'neutral'}>
        {m.change > 0 ? `↑ ${m.change}` : m.change < 0 ? `↓ ${Math.abs(m.change)}` : 'No change'}
      </Badge>
    </td>
    <td>
      <Score score={m.score}/>
    </td>
  </tr>)}
</Table> : <Empty title="No comparable scenario results"/>; }
export function AnalysisSummary({ analysis, rows }) { return <div className="le-summary-strip">
  <div>
    <small>Selected product</small>
    <strong>
      {getProduct(analysis.productId).name}
    </strong>
  </div>
  <div>
    <small>Market scope</small>
    <strong>
      {analysis.region}
    </strong>
  </div>
  <div>
    <small>Eligible markets</small>
    <strong>{rows.filter(m => m.eligible).length} of {rows.length}</strong>
  </div>
  <div>
    <small>Data reference</small>
    <strong>{DEMO.referenceYear} · Demo</strong>
  </div>
</div>; }

