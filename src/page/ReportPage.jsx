import React, { useState } from 'react';
import { useDashboard } from '../services/DashboardContext';
import { CRITERIA, DEMO, getProduct, fmt, SOURCE_NOTES } from '../services/dashboardData';
import { downloadCSV } from '../services/exportReport';
import { PageHeader, Card, Button, Field, Input, Select, Badge, Notice, Table, Country, Score, Icon, Empty, AnalysisSteps, path } from '../../UI/DashboardUI';
import { AnalysisStatus, SaveAnalysisButton } from '../../UI/AnalysisWidgets';
export default function ReportPage() {
    const { settings, analysis, rows, loading, error, result, notify } = useDashboard();
    const [format, setFormat] = useState(settings.exportFormat === 'PDF' ? 'PDF' : 'CSV'), [title, setTitle] = useState(`${getProduct(analysis.productId).name} — market analysis`), [method, setMethod] = useState(settings.includeMethodology), [coverage, setCoverage] = useState(settings.includeCoverage), [scope, setScope] = useState('all');
    const exportRows = scope === 'top' ? rows.filter(m => m.eligible).slice(0, 5) : rows;
    function download() {
        if (format === 'PDF') {
            window.print();
        }
        else {
            downloadCSV({ rows: exportRows, productId: analysis.productId, weights: analysis.weights, reportTitle: title, referenceYear: result?.referenceYear || DEMO.referenceYear, includeMethodology: method, includeCoverage: coverage });
            notify('CSV report downloaded.');
        }
    }
    return <div className="le-page le-report-page">
      <div className="le-no-print">
        <PageHeader kicker="KEEP / SHARE / EXPORT" title="Turn your shortlist into a clear next step." description="Prepare a transparent market report with your selected criteria, data context and recommendations." action={<>
          <SaveAnalysisButton />
          <Button to={path('saved')} variant="secondary" icon="bookmark">Saved analyses</Button>
        </>}/>
        <AnalysisSteps active={4}/>
      </div>
      <AnalysisStatus />
      <div className="le-report-layout">
        <div className="le-stack le-no-print">
          <Card title="Report configuration" description="Choose the information to include in your export.">
            <Field label="Report title">
              <Input value={title} onChange={e => setTitle(e.target.value)} maxLength={120}/>
            </Field>
            <Field label="Export format">
              <Select value={format} onChange={e => setFormat(e.target.value)}>
                <option value="CSV">CSV spreadsheet</option>
                <option value="PDF">PDF (browser print)</option>
              </Select>
            </Field>
            <Field label="Market scope">
              <Select value={scope} onChange={e => setScope(e.target.value)}>
                <option value="all">All markets in active analysis</option>
                <option value="top">Top five eligible markets</option>
              </Select>
            </Field>
            <div className="le-option-box">
              <label>
                <input type="checkbox" checked={method} onChange={e => setMethod(e.target.checked)}/>
                <span>
                  <strong>Include methodology</strong>
                  <small>Criteria, weights and limitations.</small>
                </span>
              </label>
              <label>
                <input type="checkbox" checked={coverage} onChange={e => setCoverage(e.target.checked)}/>
                <span>
                  <strong>Include data coverage</strong>
                  <small>Missing indicators and source context.</small>
                </span>
              </label>
            </div>
            <Button onClick={download} icon="download" disabled={loading || !!error || !exportRows.length || !title.trim()}>
              {format === 'PDF' ? 'Print / save PDF' : 'Download CSV'}
            </Button>
            <Notice>PDF uses your browser's print dialog. Select “Save as PDF” to download the preview. CSV contains the report rows and selected methodology notes.</Notice>
          </Card>
          <Card title="Report context" description="Current analysis snapshot.">
            <dl className="le-detail-list">
              <div>
                <dt>Product</dt>
                <dd>
                  {getProduct(analysis.productId).name}
                </dd>
              </div>
              <div>
                <dt>Markets</dt>
                <dd>
                  {exportRows.length}
                </dd>
              </div>
              <div>
                <dt>Reference year</dt>
                <dd>
                  {result?.referenceYear || DEMO.referenceYear}
                </dd>
              </div>
              <div>
                <dt>Data status</dt>
                <dd>
                  <Badge tone="amber">Illustrative</Badge>
                </dd>
              </div>
            </dl>
          </Card>
        </div>
        <div className="le-report-preview">
          <div className="le-preview-label le-no-print">
            <span>Report preview</span>
            <Badge tone="green">Live preview</Badge>
          </div>
          <article className="le-print-report">
            <div className="le-report-brand">
              <div className="le-brandmark">
                <Icon name="chart" size={22}/>
              </div>
              <div>
                <strong>LankaExport</strong>
                <small>INTELLIGENCE</small>
              </div>
            </div>
            <div className="le-report-kicker">EXPORT MARKET INTELLIGENCE / DEMO</div>
            <h1>
              {title || 'Untitled report'}
            </h1>
            <p className="le-muted">{getProduct(analysis.productId).name} · {analysis.region} · Reference year {result?.referenceYear || DEMO.referenceYear}</p>
            <div className="le-report-disclaimer">Illustrative demo data. This report is not official trade information and does not guarantee export success.</div>
            <h2>Executive summary</h2>
            {exportRows.find(m => m.eligible) ? <p>{exportRows.find(m => m.eligible).name} has the highest relative score among the markets shown. The analysis evaluates {exportRows.filter(m => m.eligible).length} eligible destinations using the selected criteria weights.</p> : <p>No eligible markets are included in the selected scope.</p>}
            <h2>Market recommendations</h2>
            <Table headers={['Rank', 'Market', 'Score', ...(coverage ? ['Coverage'] : [])]}>
              {exportRows.map(m => <tr key={m.id}>
                <td>
                  {m.rank ?? '—'}
                </td>
                <td>{m.flag} {m.name}</td>
                <td>
                  {m.score == null ? 'Not ranked' : fmt(m.score, 1)}
                </td>
                {coverage && <td>{m.coverage}%</td>}
              </tr>)}
            </Table>
            {method && <>
              <h2>Criteria and methodology</h2>
              <p>Demo normalized indicator weighted sum. A higher indicator score is more favorable; lower trade friction is mapped to a higher score.</p>
              <Table headers={['Criterion', 'Weight']}>
                {CRITERIA.map(c => <tr key={c.key}>
                  <td>
                    {c.label}
                  </td>
                  <td>{analysis.weights[c.key]}%</td>
                </tr>)}
              </Table>
              <p>Weights sum to 100%. This simplified demonstration is not the final validated research model.</p>
            </>}
            {coverage && <>
              <h2>Sources and limitations</h2>
              <p>Actual production datasets must be sourced and checked before use. Demo figures are synthetic.</p>
              <ul>
                {SOURCE_NOTES.map(s => <li key={s.name}>{s.name}: {s.use} (planned)</li>)}
              </ul>
            </>}
            <div className="le-report-footer">LankaExport Intelligence · Verify current sources and regulations independently.</div>
          </article>
        </div>
      </div>
    </div>;
}

