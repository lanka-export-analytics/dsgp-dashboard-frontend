import React, { useMemo, useState } from 'react';
import { useDashboard } from '../services/DashboardContext';
import { getProduct, fmt, CRITERIA, rankMarkets, DEFAULT_WEIGHTS, validWeights, DEMO } from '../services/dashboardData';
import { PageHeader, Card, Button, AnalysisSteps, Metric, Country, Score, Badge, Select, Field, Notice, WeightEditor, Empty, Progress, Icon, path } from '../../UI/DashboardUI';
import { AnalysisStatus, AnalysisSummary, RankingTable, ScoreBreakdown, SensitivityTable, SaveAnalysisButton } from '../../UI/AnalysisWidgets';
export default function RankedMarketPage() { const { analysis, rows, result, compareIds, toggleCompare, setAnalysis, loading, error } = useDashboard(); const [selected, setSelected] = useState(''), [scenario, setScenario] = useState(null); const eligible = rows.filter(m => m.eligible), top = eligible[0], market = eligible.find(m => m.id === selected) || top, product = getProduct(analysis.productId); const chosen = compareIds.filter(id => eligible.some(m => m.id === id)); const movement = result?.sensitivity || []; const scenarioRows = useMemo(() => scenario && validWeights(scenario) ? rankMarkets({ ...analysis, weights: scenario }) : [], [scenario, analysis]); return <div className="le-page">
  <PageHeader kicker="ANALYSIS / RESULTS" title="Your shortlist, with the why behind it." description="Understand the market scores, investigate the trade-offs and compare how different priorities change your recommendations." action={<>
    <SaveAnalysisButton />
    <Button to={path('reports')} icon="download">Prepare report</Button>
  </>}/>
  <AnalysisSteps active={3}/>
  <AnalysisSummary analysis={analysis} rows={rows}/>
  <AnalysisStatus />
  {!loading && !error && !eligible.length && <Notice tone="warning" title="No eligible markets">There is insufficient compatible demo data in the selected scope. Change the region or product and try again.</Notice>}
  <div className="le-metric-grid le-metric-grid--three">
    <Metric label="Highest-ranked market" value={top?.name || '—'} caption={top ? `Score ${fmt(top.score)}/100 · illustrative` : 'No eligible market'} icon="globe"/>
    <Metric label="Eligible markets" value={`${eligible.length}/${rows.length}`} caption="Only complete criteria are ranked" icon="check"/>
    <Metric label="Reference year" value={result?.referenceYear || DEMO.referenceYear} caption="Historical demo data" icon="clock" tone="amber"/>
  </div>
  {top && <Card title="Recommended market" description={`${product.name} · current criteria`} className="le-recommended">
    <div className="le-recommend-grid">
      <div>
        <Badge tone="green">#1 relative market score</Badge>
        <h2>{top.flag} {top.name}</h2>
        <p>Based on your current weights and the illustrative indicators, this destination has the highest overall score among eligible markets.</p>
        <div className="le-actions">
          <Button to={path(`country/${top.id}`)} icon="arrow">View country profile</Button>
          <Button variant="secondary" to={path('compare')}>Compare alternatives</Button>
        </div>
      </div>
      <div className="le-recommend-score">
        <small>Market score</small>
        <Score score={top.score}/>
        <Progress value={top.score}/>
        <small>Relative score, not probability of success.</small>
      </div>
    </div>
  </Card>}
  <Card title="Ranked market recommendations" description="Review all eligible markets and select up to three destinations to compare." action={<Button variant="secondary" to={path('compare')} icon="compare" disabled={chosen.length < 2}>Compare ({chosen.length})</Button>}>
    <RankingTable rows={rows} selectable selected={chosen} onToggle={toggleCompare}/>
  </Card>
  <div className="le-grid-2">
    <Card title="Why this market ranks here" description="Inspect how each criterion contributes to the total score." action={<Button variant="ghost" to={path('products?edit=1')} icon="edit">Edit weights</Button>}>
      {eligible.length > 0 && <Field label="Inspect a market">
        <Select value={market.id} onChange={e => setSelected(e.target.value)}>
          {eligible.map(m => <option key={m.id} value={m.id}>
            {m.name}
          </option>)}
        </Select>
      </Field>}
      <ScoreBreakdown market={market} weights={analysis.weights}/>
    </Card>
    <Card title="Current ranking priorities" description="The weights applied to these results.">
      {CRITERIA.map(c => <div className="le-priority-row" key={c.key}>
        <div>
          <span>
            {c.label}
          </span>
          <strong>{analysis.weights[c.key]}%</strong>
        </div>
        <Progress value={analysis.weights[c.key]}/>
      </div>)}
      <div className="le-weight-total le-valid">
        <strong>Total weight: 100%</strong>
        <Badge tone="green">Balanced</Badge>
      </div>
      <Button variant="secondary" to={path('settings')}>Manage default weights</Button>
    </Card>
  </div>
  <Card title="Ranking sensitivity analysis" description="Compare demand-only ranks with the full model using your six criteria. Only markets with complete data are included in both scenarios." action={<Badge tone="amber">Illustrative scenario</Badge>}>
    <Notice title="Research insight">Adding tariffs, non-tariff measures, logistics and risks can change the order of markets. These rank movements demonstrate the UI model, not a validated research finding.</Notice>
    <SensitivityTable rows={movement}/>
    {movement.length > 0 && <div className="le-sensitivity-note">
      <Icon name="info"/>
      <span>Positive movement indicates a better rank (closer to 1); no change means the relative position stayed the same.</span>
    </div>}
  </Card>
  <Card title="Test a different weighting scenario" description="Explore how changing your priorities may change the ranking. The test uses the local illustrative model and does not modify your saved settings." action={<Button variant="secondary" onClick={() => setScenario(scenario ? null : { ...analysis.weights })}>
    {scenario ? 'Close scenario' : 'Try another scenario'}
  </Button>}>
    {scenario && <>
      <WeightEditor weights={scenario} onChange={setScenario} onReset={() => setScenario({ ...DEFAULT_WEIGHTS })}/>
      {validWeights(scenario) && <>
        <h3 className="le-subheading">Scenario top five</h3>
        <RankingTable rows={scenarioRows} limit={5}/>
        <Button onClick={() => { setAnalysis({ productId: analysis.productId, region: analysis.region, weights: { ...scenario } }); setScenario(null); }} icon="refresh">Apply scenario to analysis</Button>
      </>}
    </>}
  </Card>
  <Notice tone="warning" title="Verify before making a market decision">The scores shown are illustrative and use historical demo fixtures. A high score does not guarantee profitability or regulatory compliance. Review source data, actual shipping costs and current market-entry requirements.</Notice>
</div>; }

