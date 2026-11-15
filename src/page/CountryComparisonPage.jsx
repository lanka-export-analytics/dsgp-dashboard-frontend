import React, { useState } from 'react';
import { useDashboard } from '../services/DashboardContext';
import { CRITERIA, fmt, getProduct } from '../services/dashboardData';
import { PageHeader, Card, Button, Field, Select, Country, Score, Badge, Progress, TrendChart, Table, Empty, Notice, Icon, path } from '../../UI/DashboardUI';
import { AnalysisStatus, SaveAnalysisButton } from '../../UI/AnalysisWidgets';
export default function CountryComparisonPage() {
    const { analysis, rows, compareIds, setCompareIds } = useDashboard();
    const [addId, setAddId] = useState('');
    const eligible = rows.filter(m => m.eligible), chosen = compareIds.map(id => eligible.find(m => m.id === id)).filter(Boolean), available = eligible.filter(m => !chosen.some(c => c.id === m.id)), best = chosen.length ? chosen.reduce((a, b) => a.score >= b.score ? a : b) : null;
    const trendMax = Math.ceil(Math.max(1, ...chosen.flatMap(m => m.trend)) * 1.1 / 10) * 10;
    const add = () => {
        if (addId && chosen.length < 3) {
            setCompareIds([...chosen.map(m => m.id), addId]);
            setAddId('');
        }
    };
    return <div className="le-page">
      <PageHeader kicker={`COMPARE / ${getProduct(analysis.productId).name.toUpperCase()}`} title="Different markets. Different advantages." description="Compare the indicators behind your shortlist using the same criteria, weights and data period." action={<>
        <Button variant="secondary" to={path('markets')} icon="back">Market Explorer</Button>
        <SaveAnalysisButton />
      </>}/>
      <Card title="Select markets to compare" description="Choose two or three eligible destination markets from the active analysis.">
        <div className="le-selected-markets">
          {chosen.map(m => <div className="le-selected-market" key={m.id}>
            <Country market={m}/>
            <button className="le-icon-btn" aria-label={`Remove ${m.name}`} onClick={() => setCompareIds(chosen.filter(c => c.id !== m.id).map(c => c.id))}>
              <Icon name="close" size={16}/>
            </button>
          </div>)}
          {chosen.length < 3 && <div className="le-add-market">
            <Field label="Add destination">
              <Select value={addId} onChange={e => setAddId(e.target.value)}>
                <option value="">Select market</option>
                {available.map(m => <option key={m.id} value={m.id}>
                  {m.name}
                </option>)}
              </Select>
            </Field>
            <Button disabled={!addId} onClick={add} icon="plus">Add</Button>
          </div>}
        </div>
        <AnalysisStatus />
        {chosen.length < 2 && <Empty title="Choose at least two markets" description="Select eligible destinations to see a consistent side-by-side comparison."/>}
      </Card>
      {chosen.length >= 2 && <>
        <div className="le-comparison-cards" style={{ '--count': chosen.length }}>
          {chosen.map(m => <Card key={m.id} title={m.name} description={m.region} action={<span className="le-big-flag">
            {m.flag}
          </span>}>
            <div className="le-compare-score">
              <Score score={m.score}/>
              <Badge tone={m.id === best.id ? 'green' : 'neutral'}>
                {m.id === best.id ? 'Highest score' : `Rank #${m.rank}`}
              </Badge>
            </div>
            <Progress value={m.score}/>
            <dl className="le-detail-list">
              <div>
                <dt>Import demand</dt>
                <dd>${fmt(m.imports)}M</dd>
              </div>
              <div>
                <dt>Market growth</dt>
                <dd>+{fmt(m.growth, 1)}%</dd>
              </div>
              <div>
                <dt>Data coverage</dt>
                <dd>{m.coverage}%</dd>
              </div>
            </dl>
            <Button variant="secondary" to={path(`country/${m.id}`)}>View profile</Button>
          </Card>)}
        </div>
        <Card title="Side-by-side indicator comparison" description="Normalized scores use the same 0–100 scale. Higher is more favorable. Best values per criterion are highlighted.">
          <Table headers={['Criterion', 'Weight', ...chosen.map(m => `${m.flag} ${m.name}`)]}>
            {CRITERIA.map(c => { const max = Math.max(...chosen.map(m => m.indicators[c.key])); return <tr key={c.key}>
              <td>
                <strong>
                  {c.label}
                </strong>
                <small className="le-table-sub">
                  {c.description}
                </small>
              </td>
              <td>{analysis.weights[c.key]}%</td>
              {chosen.map(m => <td key={m.id}>
                <div className="le-comparison-cell">
                  <strong>
                    {fmt(m.indicators[c.key])}
                  </strong>
                  <Progress value={m.indicators[c.key]}/>
                  {m.indicators[c.key] === max && <Badge tone="green">Strongest</Badge>}
                </div>
              </td>)}
            </tr>; })}
            <tr className="le-table-total">
              <td>
                <strong>Overall score</strong>
              </td>
              <td>100%</td>
              {chosen.map(m => <td key={m.id}>
                <Score score={m.score}/>
              </td>)}
            </tr>
          </Table>
        </Card>
        <Card title="Demand trends" description="Compare synthetic historical import values (USD millions) using the same vertical scale for every market.">
          <div className="le-comparison-cards" style={{ '--count': chosen.length }}>
            {chosen.map(m => <div className="le-chart-card" key={m.id}>
              <Country market={m}/>
              <div className="le-stat-inline">
                <strong>${fmt(m.imports)}M</strong>
                <Badge tone="green">+{fmt(m.growth, 1)}%</Badge>
              </div>
              <TrendChart values={m.trend} min={0} max={trendMax}/>
            </div>)}
          </div>
        </Card>
        <Card title="What differentiates these markets?" description="Use the criteria breakdown to understand practical strengths and trade-offs.">
          <div className="le-comparison-cards" style={{ '--count': chosen.length }}>
            {chosen.map(m => { const sorted = [...CRITERIA].sort((a, b) => m.indicators[b.key] - m.indicators[a.key]); return <div className="le-interpretation" key={m.id}>
              <Country market={m}/>
              <strong className="le-positive">Relative strengths</strong>
              {sorted.slice(0, 2).map(c => <div key={c.key}><Icon name="check"/>{c.label}: {fmt(m.indicators[c.key])}/100</div>)}
              <strong className="le-warn">Areas to investigate</strong>
              {sorted.slice(-2).map(c => <div key={c.key}><Icon name="alert"/>{c.label}: {fmt(m.indicators[c.key])}/100</div>)}
              <Button variant="ghost" to={path(`risk?market=${m.id}`)}>Review trade barriers</Button>
            </div>; })}
          </div>
          <Notice title="Interpretation">The highest overall score depends on your weights. A market that leads on demand may not be the strongest choice for logistics or trade friction.</Notice>
        </Card>
        <div className="le-actions">
          <Button to={path('reports')} icon="download">Prepare report</Button>
          <Button variant="secondary" to={path('rankings')}>Back to rankings</Button>
        </div>
      </>}
    </div>;
}

