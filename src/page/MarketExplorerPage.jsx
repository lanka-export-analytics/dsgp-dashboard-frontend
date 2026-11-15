import React, { useMemo, useState } from 'react';
import { useDashboard } from '../services/DashboardContext';
import { fmt, getProduct } from '../services/dashboardData';
import { PageHeader, Card, Button, Search, RegionSelect, Field, Select, MarketMap, Country, Score, Badge, Progress, Notice, Empty, Metric, path } from '../../UI/DashboardUI';
import { RankingTable, AnalysisStatus } from '../../UI/AnalysisWidgets';
export default function MarketExplorerPage() { const { analysis, rows, compareIds, toggleCompare, setCompareIds } = useDashboard(); const [query, setQuery] = useState(''), [region, setRegion] = useState('All regions'), [sort, setSort] = useState('score'), [complete, setComplete] = useState(false), [selected, setSelected] = useState(''); const markets = useMemo(() => rows.filter(m => (region === 'All regions' || m.region === region) && (!complete || m.eligible) && (`${m.name} ${m.region} ${m.code}`.toLowerCase().includes(query.toLowerCase()))).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'growth' ? b.growth - a.growth : sort === 'demand' ? b.imports - a.imports : (b.score ?? -1) - (a.score ?? -1)), [rows, query, region, sort, complete]); const bestMarket = markets.filter(m => m.eligible).reduce((best, m) => !best || m.score > best.score ? m : best, null); const market = markets.find(m => m.id === selected) || markets[0]; const chosen = compareIds.filter(id => rows.some(m => m.id === id && m.eligible)); return <div className="le-page">
  <PageHeader kicker={`DISCOVER / ${getProduct(analysis.productId).name.toUpperCase()}`} title="Explore the markets behind the scores." description="Discover destination markets, explore key indicators, and select the countries you want to compare." action={<Button to={path('products')} variant="secondary" icon="filter">Change analysis</Button>}/>
  <div className="le-metric-grid le-metric-grid--three">
    <Metric label="Markets in view" value={markets.length} caption={`Scope: ${analysis.region}`} icon="globe"/>
    <Metric label="Eligible for ranking" value={markets.filter(m => m.eligible).length} caption="All required criteria available" icon="check"/>
    <Metric label="Top market in view" value={bestMarket?.score == null ? '—' : `${fmt(bestMarket.score)}/100`} caption={bestMarket?.name || 'No eligible markets'} icon="chart"/>
  </div>
  <Card title="Market Explorer" description="Filters apply to the current product and analysis scope.">
    <div className="le-filter-grid">
      <Search value={query} onChange={setQuery} placeholder="Search country or region…" label="Search markets"/>
      <Field label="Region">
        <RegionSelect value={region} onChange={setRegion}/>
      </Field>
      <Field label="Sort by">
        <Select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="score">Market score</option>
          <option value="demand">Import demand</option>
          <option value="growth">Growth</option>
          <option value="name">Country name</option>
        </Select>
      </Field>
      <label className="le-check-filter"><input type="checkbox" checked={complete} onChange={e => setComplete(e.target.checked)}/> Complete data only</label>
      <Button variant="secondary" onClick={() => { setQuery(''); setRegion('All regions'); setSort('score'); setComplete(false); }} icon="refresh">Reset</Button>
    </div>
    <AnalysisStatus />
    <div className="le-explorer-grid">
      <MarketMap markets={markets} selected={market?.id} onSelect={setSelected}/>
      <div className="le-market-preview">
        {market ? <>
          <Badge tone={market.eligible ? 'green' : 'amber'}>
            {market.eligible ? 'Eligible market' : 'Incomplete data'}
          </Badge>
          <Country market={market}/>
          <div className="le-preview-score">
            <small>Market score</small>
            <Score score={market.score}/>
            <Progress value={market.score}/>
          </div>
          <dl className="le-detail-list">
            <div>
              <dt>Import demand</dt>
              <dd>${fmt(market.imports)}M</dd>
            </div>
            <div>
              <dt>Growth</dt>
              <dd>+{fmt(market.growth, 1)}%</dd>
            </div>
            <div>
              <dt>Tariff</dt>
              <dd>{fmt(market.duty, 1)}%</dd>
            </div>
            <div>
              <dt>Coverage</dt>
              <dd>{market.coverage}%</dd>
            </div>
          </dl>
          <Button to={path(`country/${market.id}`)} icon="arrow">View country profile</Button>
          <Button variant="secondary" disabled={!market.eligible || (!chosen.includes(market.id) && chosen.length >= 3)} onClick={() => toggleCompare(market.id)}>
            {chosen.includes(market.id) ? 'Remove from comparison' : 'Add to comparison'}
          </Button>
        </> : <Empty title="No matching markets"/>}
      </div>
    </div>
  </Card>
  <Card title="Available destination markets" description="Select up to three eligible markets for side-by-side analysis." action={<Button to={path('compare')} icon="compare" disabled={chosen.length < 2}>Compare markets ({chosen.length})</Button>}>
    <RankingTable rows={markets} selectable selected={chosen} onToggle={toggleCompare}/>
    {chosen.length > 0 && <div className="le-compare-bar">
      <div>
        <strong>{chosen.length} selected</strong>
        <span> {chosen.map(id => rows.find(m => m.id === id)?.name).join(' · ')}</span>
      </div>
      <Button variant="ghost" onClick={() => setCompareIds([])}>Clear</Button>
      <Button to={path('compare')} disabled={chosen.length < 2} icon="arrow">Open comparison</Button>
    </div>}
  </Card>
  <Notice tone="warning" title="Data coverage matters">Markets with missing required indicators are not ranked. The displayed trade amounts and scores are synthetic fixtures; verify real data from the source before exporting.</Notice>
</div>; }

