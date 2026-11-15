import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../services/DashboardContext';
import { getProduct, fmt, DEMO } from '../services/dashboardData';
import { PageHeader, Card, Button, Metric, ProductSelect, Field, RegionSelect, Country, Score, Badge, TrendChart, Empty, Icon, path } from '../../UI/DashboardUI';
import { AnalysisStatus, RankingTable } from '../../UI/AnalysisWidgets';
export default function DashboardOverviewPage() {
  const { settings, analysis, rows, saved, openSaved } = useDashboard();
  const [product, setProduct] = useState(settings.productId), [region, setRegion] = useState(settings.region);
  const navigate = useNavigate();
  const eligible = rows.filter(m => m.eligible), top = eligible[0], current = getProduct(analysis.productId);
  return <div className="le-page">
    <PageHeader kicker="YOUR NEXT EXPORT OPPORTUNITY" title="Find the right market for your product." description="Discover global opportunities for Sri Lankan exports through data-driven market intelligence." action={<Button to={path('products')} icon="plus">Start new analysis</Button>} />
    <div className="le-hero">
      <div>
        <div className="le-kicker">EXPORTER WORKSPACE</div>
        <h2>A clearer next step for your business.</h2>
        <p>Choose a product, evaluate market signals and build an export shortlist with the criteria that matter to you.</p>
        <div className="le-hero-form">
          <Field label="Product">
            <ProductSelect value={product} onChange={setProduct} />
          </Field>
          <Field label="Market region">
            <RegionSelect value={region} onChange={setRegion} />
          </Field>
          <Button onClick={() => navigate(path(`products?product=${product}&region=${encodeURIComponent(region)}`))} icon="arrow">Analyze a product</Button>
        </div>
      </div>
      <div className="le-hero-aside">
        <div className="le-hero-icon">
          <Icon name="chart" size={34} />
        </div>
        <Badge tone="green">Current analysis · Demo</Badge>
        <span>Top recommended market</span>
        {top ? <>
          <h3>{top.flag} {top.name}</h3>
          <Score score={top.score} />
          <Button to={path('rankings')} variant="secondary" icon="arrow">Explore recommendations</Button>
        </> : <p>Start an analysis to see results.</p>}
      </div>
    </div>
    <AnalysisStatus />
    <div className="le-metric-grid">
      <Metric label="Eligible markets" value={`${eligible.length}/${rows.length}`} caption="Markets with complete demo criteria" icon="globe" />
      <Metric label="Top market score" value={top ? `${fmt(top.score)}/100` : '—'} caption={top ? `${top.name} · current weights` : 'No eligible market'} icon="chart" />
      <Metric label="Saved analyses" value={saved.length} caption="Research saved in this browser" icon="bookmark" />
      <Metric label="Reference year" value={DEMO.referenceYear} caption="Historical demo snapshot" icon="clock" tone="amber" />
    </div>
    <div className="le-grid-2">
      <Card title="Top export opportunities" description={`${current.name} · current analysis`} action={<Button variant="ghost" to={path('rankings')} icon="arrow">All rankings</Button>}>
        <div className="le-market-list">
          {eligible.slice(0, 4).map(m => <div className="le-list-row" key={m.id}>
            <span className="le-rank">
              {m.rank}
            </span>
            <Country market={m} />
            <Score score={m.score} />
            <Button variant="ghost" to={path(`country/${m.id}`)}>View</Button>
          </div>)}
        </div>
      </Card>
      <Card title="Demand trend" description={top ? `${top.name} · synthetic import-value trend (USD M)` : 'Select an analysis'}>
        {top ? <>
          <div className="le-stat-inline">
            <strong>${fmt(top.imports)}M</strong>
            <Badge tone="green">+{fmt(top.growth, 1)}% growth</Badge>
          </div>
          <TrendChart values={top.trend} />
        </> : <Empty title="No eligible markets" />}
      </Card>
    </div>
    <Card title="Market shortlist" description="Compare demand, growth and the completeness of your data before selecting a destination." action={<Button variant="secondary" to={path('markets')}>Market Explorer</Button>}>
      <RankingTable rows={rows} limit={5} />
    </Card>
    <div className="le-grid-2">
      <Card title="Continue your research" description="Open a previously saved analysis." action={<Button variant="ghost" to={path('saved')}>View all</Button>}>
        {saved.length ? saved.slice(0, 3).map(s => <div key={s.id} className="le-list-row">
          <div className="le-iconbox">
            <Icon name="bookmark" />
          </div>
          <div className="le-grow">
            <strong>
              {s.name}
            </strong>
            <small>{getProduct(s.productId).name} · {new Date(s.createdAt).toLocaleDateString()}</small>
          </div>
          <Button variant="secondary" onClick={() => { openSaved(s); navigate(path('rankings')); }}>Open</Button>
        </div>) : <Empty title="No saved analyses yet" description="Save a market analysis to return to the exact criteria and snapshot." action={<Button to={path('products')}>Create analysis</Button>} />}
      </Card>
      <Card title="Verify before exporting" description="A strong score is only the beginning.">
        <div className="le-check-list">
          {['Confirm the exact HS code and product specifications.', 'Review current tariffs and non-tariff requirements.', 'Check the reference year and source coverage.', 'Compare practical costs and risks before committing.'].map(s => <div key={s}>
            <Icon name="check" />
            {s}
          </div>)}
        </div>
        <div className="le-actions">
          <Button variant="secondary" to={path('risk')} icon="shield">Review trade barriers</Button>
          <Button variant="ghost" to={path('help')}>Get guidance</Button>
        </div>
      </Card>
    </div>
  </div>;
}

