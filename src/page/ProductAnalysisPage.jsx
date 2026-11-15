import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDashboard } from '../services/DashboardContext';
import { CRITERIA, PRODUCTS, DEFAULT_WEIGHTS, getProduct, validWeights } from '../services/dashboardData';
import { PageHeader, Card, Button, AnalysisSteps, Field, ProductSelect, RegionSelect, WeightEditor, Badge, Notice, Icon, path } from '../../UI/DashboardUI';
export default function ProductAnalysisPage() {
    const { settings, analysis, setAnalysis } = useDashboard();
    const [params] = useSearchParams();
    const navigate = useNavigate(), editing = params.get('edit') === '1';
    const [productId, setProductId] = useState(params.get('product') || (editing ? analysis.productId : settings.productId)), [region, setRegion] = useState(params.get('region') || (editing ? analysis.region : settings.region)), [weights, setWeights] = useState({ ...DEFAULT_WEIGHTS, ...(editing ? analysis.weights : settings.weights) }), [step, setStep] = useState(editing ? 2 : 1);
    const product = getProduct(productId);
    function generate() {
        if (!validWeights(weights))
            return;
        setAnalysis({ productId: product.id, weights: { ...weights }, region });
        navigate(path('rankings'));
    }
    return <div className="le-page">
      <PageHeader kicker="PRODUCT ANALYSIS / NEW ANALYSIS" title="A better market choice starts here." description="Select your export product, choose the market scope and customize the criteria that influence your recommendations." action={<Button variant="secondary" to={path('settings')} icon="settings">Default preferences</Button>}/>
      <AnalysisSteps active={step}/>
      <div className="le-analysis-layout">
        <div className="le-stack">
          <Card title="1. Choose your export product" description="Select a supported Sri Lankan product to begin.">
            <div className="le-product-grid">
              {PRODUCTS.map(p => <button type="button" className={`le-product-option ${product.id === p.id ? 'is-selected' : ''}`} key={p.id} onClick={() => setProductId(p.id)}>
                <span className="le-product-icon">
                  {p.icon}
                </span>
                <div>
                  <strong>
                    {p.name}
                  </strong>
                  <small>{p.category} · HS {p.hs}</small>
                </div>
                {product.id === p.id && <span className="le-product-check">
                  <Icon name="check" size={16}/>
                </span>}
              </button>)}
            </div>
            <div className="le-field-grid">
              <Field label="Selected product">
                <ProductSelect value={product.id} onChange={setProductId}/>
              </Field>
              <Field label="HS code (illustrative category)">
                <input className="le-input" value={product.hs} readOnly/>
              </Field>
              <Field label="Category">
                <input className="le-input" value={product.category} readOnly/>
              </Field>
              <Field label="Target market scope">
                <RegionSelect value={region} onChange={setRegion}/>
              </Field>
            </div>
            <Notice title="Product classification">
              {product.description}
            </Notice>
            {step === 1 && <div className="le-actions">
              <Button onClick={() => setStep(2)} icon="arrow">Continue to criteria</Button>
            </div>}
          </Card>
          {step >= 2 && <Card title="2. Set ranking criteria" description="Customize your analysis without changing the saved global defaults." action={<Button variant="secondary" onClick={() => setWeights({ ...settings.weights })} icon="refresh">Use saved defaults</Button>}>
            <WeightEditor weights={weights} onChange={setWeights} onReset={() => setWeights({ ...DEFAULT_WEIGHTS })}/>
            <Notice title="How the score works">The demo uses a weighted sum of normalized 0–100 indicators. Lower trade costs, barriers and risks are converted into higher favorable scores. Your backend will supply the research model and actual data.</Notice>
            <div className="le-actions">
              <Button variant="secondary" icon="back" onClick={() => setStep(1)}>Back</Button>
              <Button icon="arrow" onClick={generate} disabled={!validWeights(weights)}>Generate market rankings</Button>
            </div>
          </Card>}
        </div>
        <aside className="le-stack">
          <Card title="Analysis summary" description="Your current configuration.">
            <div className="le-product-summary">
              <span className="le-product-icon">
                {product.icon}
              </span>
              <div>
                <strong>
                  {product.name}
                </strong>
                <small>HS {product.hs} · {product.category}</small>
              </div>
            </div>
            <dl className="le-detail-list">
              <div>
                <dt>Market scope</dt>
                <dd>
                  {region}
                </dd>
              </div>
              <div>
                <dt>Criteria</dt>
                <dd>
                  {CRITERIA.length}
                </dd>
              </div>
              <div>
                <dt>Total weight</dt>
                <dd>{Object.values(weights).reduce((a, b) => a + b, 0)}%</dd>
              </div>
              <div>
                <dt>Data status</dt>
                <dd>
                  <Badge tone="amber">Demo</Badge>
                </dd>
              </div>
            </dl>
            <div className="le-divider"/>
            {CRITERIA.map(c => <div className="le-summary-weight" key={c.key}>
              <span>
                {c.label}
              </span>
              <strong>{weights[c.key]}%</strong>
            </div>)}
          </Card>
          <Card title="What happens next?" description="The ranking workflow.">
            <div className="le-check-list">
              {['Check product and market data coverage.', 'Calculate scores using your chosen weights.', 'Explain the indicators behind each recommendation.', 'Compare destinations and save your shortlist.'].map(s => <div key={s}>
                <Icon name="check"/>
                {s}
              </div>)}
            </div>
            <Button variant="secondary" to={path('help')}>Read analysis guidance</Button>
          </Card>
        </aside>
      </div>
    </div>;
}

