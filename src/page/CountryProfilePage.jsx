import React from 'react';
import { useParams } from 'react-router-dom';
import { useDashboard } from '../services/DashboardContext';
import { CRITERIA, fmt, getProduct, DEMO } from '../services/dashboardData';
import { PageHeader, Card, Button, Country, Score, Badge, Metric, Progress, TrendChart, Notice, Empty, Icon, path } from '../../UI/DashboardUI';
import { AnalysisStatus, ScoreBreakdown } from '../../UI/AnalysisWidgets';
export default function CountryProfilePage() {
    const { countryId } = useParams();
    const { rows, analysis, compareIds, toggleCompare, loading } = useDashboard();
    const m = rows.find(x => x.id === countryId);
    if (!m)
        return <div className="le-page">
          <PageHeader kicker="MARKET EXPLORER / COUNTRY PROFILE" title="Country profile" description="Review detailed market indicators."/>
          <AnalysisStatus />
          {!loading && <Card>
            <Empty title="Market not in the current analysis" description="Choose a market from the active results or create an analysis with a broader region." action={<Button to={path('markets')}>Back to Market Explorer</Button>}/>
          </Card>}
        </div>;
    const sorted = [...CRITERIA].filter(c => m.indicators[c.key] != null).sort((a, b) => m.indicators[b.key] - m.indicators[a.key]);
    return <div className="le-page">
      <PageHeader kicker="MARKET EXPLORER / COUNTRY PROFILE" title={`${m.flag} ${m.name}`} description={`${getProduct(analysis.productId).name} · ${m.region} · Historical illustrative dataset`} action={<>
        <Button variant="secondary" to={path('markets')} icon="back">Market Explorer</Button>
        <Button disabled={!m.eligible || (!compareIds.includes(m.id) && compareIds.length >= 3)} onClick={() => toggleCompare(m.id)} icon="compare">
          {compareIds.includes(m.id) ? 'Remove from comparison' : 'Add to comparison'}
        </Button>
      </>}/>
      <div className="le-hero le-country-hero">
        <div>
          <Badge tone={m.eligible ? 'green' : 'amber'}>
            {m.eligible ? `Rank #${m.rank} · Eligible market` : 'Insufficient data'}
          </Badge>
          <h2>Market snapshot</h2>
          <p>Explore demand, trade access, logistics and country risk for this destination.</p>
          <dl className="le-hero-detail">
            <div>
              <dt>Region</dt>
              <dd>
                {m.region}
              </dd>
            </div>
            <div>
              <dt>Capital</dt>
              <dd>
                {m.capital}
              </dd>
            </div>
            <div>
              <dt>Reference year</dt>
              <dd>{DEMO.referenceYear} · Demo</dd>
            </div>
          </dl>
        </div>
        <div className="le-hero-aside">
          <span>Overall market score</span>
          <Score score={m.score}/>
          <Progress value={m.score}/>
          <Badge tone={m.eligible ? 'green' : 'amber'}>{m.coverage}% coverage</Badge>
          <small>Relative score, not a probability of success.</small>
        </div>
      </div>
      <div className="le-metric-grid">
        <Metric label="Import demand" value={`$${fmt(m.imports)}M`} caption="Synthetic annual import value" icon="chart"/>
        <Metric label="Import growth" value={`+${fmt(m.growth, 1)}%`} caption="Illustrative growth indicator" icon="chart"/>
        <Metric label="Tariff indicator" value={`${fmt(m.duty, 1)}%`} caption="Demo rate · verify actual duty" icon="shield" tone="amber"/>
        <Metric label="Estimated logistics" value={`$${fmt(m.freight)}`} caption="Illustrative cost, not a quote" icon="box"/>
      </div>
      {!m.eligible && <Notice tone="warning" title="Insufficient data">One or more required indicators are missing. This destination is not ranked until sufficient compatible data is available.</Notice>}
      <div className="le-grid-2">
        <Card title="Import demand trend" description="Synthetic historical annual imports (USD millions).">
          <TrendChart values={m.trend}/>
          <div className="le-stat-inline">
            <strong>${fmt(m.imports)}M</strong>
            <Badge tone="green">+{fmt(m.growth, 1)}%</Badge>
          </div>
        </Card>
        <Card title="Indicator profile" description="Higher normalized values represent more favorable indicators.">
          {CRITERIA.map(c => <div className="le-priority-row" key={c.key}>
            <div>
              <span>
                {c.label}
              </span>
              <strong>
                {m.indicators[c.key] == null ? 'Missing' : fmt(m.indicators[c.key]) + '/100'}
              </strong>
            </div>
            <Progress value={m.indicators[c.key]}/>
          </div>)}
        </Card>
      </div>
      <div className="le-grid-2">
        <Card title="Market strengths" description="Signals worth investigating.">
          <div className="le-check-list">
            {sorted.slice(0, 3).map(c => <div key={c.key}><Icon name="check"/>{c.label}: {fmt(m.indicators[c.key])}/100</div>)}
          </div>
          <Notice>These strengths are relative to the demo scoring method, not guaranteed outcomes.</Notice>
        </Card>
        <Card title="Trade-offs and risks" description="Areas where further due diligence is recommended.">
          <div className="le-check-list le-check-list--warn">
            {sorted.slice(-3).map(c => <div key={c.key}><Icon name="alert"/>{c.label}: {fmt(m.indicators[c.key])}/100</div>)}
          </div>
          <Button variant="secondary" to={path(`risk?market=${m.id}`)} icon="shield">Explore trade barriers</Button>
        </Card>
      </div>
      {m.eligible && <Card title="Score breakdown" description="How this market's indicators contribute to your current score.">
        <ScoreBreakdown market={m} weights={analysis.weights}/>
      </Card>}
      <Card title="Before entering this market" description="Illustrative checks; confirm the actual requirements with official sources.">
        <div className="le-check-list">
          {m.barriers.map(s => <div key={s}>
            <Icon name="shield"/>
            {s}
          </div>)}
        </div>
        <div className="le-actions">
          <Button to={path('compare')} icon="compare">Compare markets</Button>
          <Button variant="secondary" to={path('help')}>Read verification guidance</Button>
        </div>
      </Card>
    </div>;
}

