import React, { useState } from 'react';
import { useDashboard } from '../services/DashboardContext';
import { SOURCE_NOTES } from '../services/dashboardData';
import { PageHeader, Card, Button, Search, Notice, Field, Input, Dialog, Empty, Icon, path } from '../../UI/DashboardUI';
const steps = [['01', 'Choose a product', 'Select a supported Sri Lankan product and confirm its HS classification.', 'products'], ['02', 'Adjust criteria', 'Set the importance of demand, tariffs, barriers, logistics and risks.', 'products'], ['03', 'Explore & compare', 'Review eligible destinations and the indicator values behind each score.', 'markets'], ['04', 'Save & export', 'Save your analysis and prepare a report with methodology notes.', 'reports']];
const guides = [['Market Explorer', 'Understand filters, regions and destination profiles.', 'markets', 'globe'], ['Ranking methodology', 'Learn how the normalized indicator scores and criteria weights work.', 'rankings', 'chart'], ['Country comparison', 'Compare eligible markets using the same indicators and scales.', 'compare', 'compare'], ['Risk & trade barriers', 'Understand tariffs, non-tariff measures and country risk.', 'risk', 'shield'], ['Reports & saved analyses', 'Preserve your weights, reference year and report context.', 'reports', 'report']];
const faqs = [['What does a market score mean?', 'It is a relative score based on the selected indicators and weights, not a probability of export success. The current demo uses a simple weighted sum.'], ['Can I change the ranking weights?', 'Yes. Use Ranking Preferences in Settings to save your default preset, or adjust the criteria for a particular analysis. The combined weights must total 100%.'], ['Why is a market missing from my results?', 'Some destinations may lack sufficient compatible data. The dashboard leaves such markets unranked. Review coverage warnings and reference years.'], ['Is the trade data live?', 'No. This frontend uses synthetic demonstration fixtures. The proposed production system uses prepared historical data, with source names and reference years.'], ['How can I compare countries?', 'Select up to three eligible destination markets in Market Explorer or the Rankings table, then open Country Comparison. At least two are required.'], ['What happens to saved analyses if I change Settings?', 'Saved analyses preserve their original weights and data snapshot. Settings apply to new analyses.'], ['Can I rely on the dashboard for legal or customs advice?', 'No. Use the dashboard for decision support and independently verify current regulations, shipping costs and market-entry requirements with official sources.']];
export default function HelpGuidancePage() {
    const [query, setQuery] = useState(''), [feedback, setFeedback] = useState(false), [message, setMessage] = useState(''), [subject, setSubject] = useState(''), [faqOpen, setFaqOpen] = useState(0);
    const { notify } = useDashboard();
    const matches = items => items.filter(x => `${x[0]} ${x[1]}`.toLowerCase().includes(query.toLowerCase()));
    const foundGuides = matches(guides), foundFaqs = matches(faqs);
    function submit() {
        if (!message.trim())
            return;
        try {
            const key = 'lankaexport-demo-v1:feedback';
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            localStorage.setItem(key, JSON.stringify([...existing, { subject: subject.trim(), message: message.trim(), createdAt: new Date().toISOString() }]));
            notify('Feedback saved locally. Connect your backend to send it.');
        }
        catch {
            notify('Feedback could not be saved locally.');
        }
        setFeedback(false);
        setMessage('');
        setSubject('');
    }
    return <div className="le-page">
      <PageHeader kicker="WORKSPACE / HELP" title="Help & Guidance" description="Learn how to explore markets, interpret rankings and make informed export decisions."/>
      <div className="le-help-hero">
        <div className="le-kicker">LANKAEXPORT HELP CENTER</div>
        <h2>How can we help?</h2>
        <p>Find answers, explore the methodology and get the most out of your dashboard.</p>
        <Search value={query} onChange={setQuery} placeholder="Search guides, FAQs and methodology…" label="Search help center"/>
      </div>
      {!query && <Card title="Getting started" description="Four steps from a product idea to a practical market shortlist.">
        <div className="le-help-steps">
          {steps.map(([num, title, desc, route]) => <div className="le-guide-card" key={num}>
            <span className="le-guide-number">
              {num}
            </span>
            <h3>
              {title}
            </h3>
            <p>
              {desc}
            </p>
            <Button variant="ghost" to={path(route)} icon="arrow">Open section</Button>
          </div>)}
        </div>
        <Button to={path('products')} icon="arrow">Start a product analysis</Button>
      </Card>}
      <Card title="Browse guidance" description="Find practical help for each part of your workspace.">
        {foundGuides.length ? foundGuides.map(([title, desc, route, icon]) => <div className="le-help-row" key={title}>
          <div className="le-iconbox">
            <Icon name={icon}/>
          </div>
          <div className="le-grow">
            <strong>
              {title}
            </strong>
            <p>
              {desc}
            </p>
          </div>
          <Button variant="secondary" to={path(route)} icon="arrow">Open guide</Button>
        </div>) : <Empty title="No matching guides" description="Try a different search term."/>}
      </Card>
      <Card title="Frequently asked questions" description="Quick answers to common questions about your analysis.">
        <div className="le-faq-list">
          {foundFaqs.length ? foundFaqs.map(([q, a]) => { const index = faqs.findIndex(f => f[0] === q), open = faqOpen === index; return <div className="le-faq" key={q}>
            <button type="button" aria-expanded={open} onClick={() => setFaqOpen(open ? -1 : index)}>
              <strong>
                {q}
              </strong>
              <Icon name={open ? 'close' : 'plus'}/>
            </button>
            {open && <div className="le-faq-answer">
              {a}
            </div>}
          </div>; }) : <Empty title="No matching questions" description="Search for a topic such as ranking, data or reports."/>}
        </div>
      </Card>
      {!query && <>
        <Card title="Data sources & methodology" description="Understand where the indicators come from and how to use them responsibly.">
          <div className="le-source-grid">
            {SOURCE_NOTES.map(s => <div className="le-guide-card" key={s.name}>
              <div className="le-kicker">PLANNED DATA SOURCE</div>
              <h3>
                {s.name}
              </h3>
              <p>
                {s.use}
              </p>
              <span className="le-muted le-small">
                {s.status}
              </span>
            </div>)}
          </div>
          <Button variant="secondary" to={path('settings')} icon="arrow">View data preferences</Button>
        </Card>
        <Notice tone="warning" title="Before making an export decision">Recommendations are illustrative decision-support information. Verify current regulations, costs and market conditions independently before exporting. The dashboard does not provide legal advice or guarantee profits.</Notice>
        <Card title="Need more help?" description="Report a data issue or tell us which part of the dashboard you are finding difficult.">
          <div className="le-help-row">
            <div className="le-iconbox">
              <Icon name="help"/>
            </div>
            <div className="le-grow">
              <strong>Report an issue</strong>
              <p>Include the product, country or analysis you were reviewing.</p>
            </div>
            <Button variant="secondary" onClick={() => setFeedback(true)}>Send feedback</Button>
          </div>
          <p className="le-muted le-small">Feedback is stored locally in the demo. It is not sent to a support team until you connect your backend.</p>
        </Card>
      </>}
      {feedback && <Dialog title="Send feedback" onClose={() => setFeedback(false)} footer={<>
        <Button variant="secondary" onClick={() => setFeedback(false)}>Cancel</Button>
        <Button disabled={!message.trim()} onClick={submit}>Save feedback</Button>
      </>}>
        <Field label="Subject">
          <Input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Brief description" maxLength={120}/>
        </Field>
        <Field label="Feedback">
          <textarea className="le-input" rows="5" value={message} onChange={e => setMessage(e.target.value)} placeholder="Describe the issue…" maxLength={2000}/>
        </Field>
        <Notice>Saved in this browser only. Connect your backend to send feedback.</Notice>
      </Dialog>}
    </div>;
}

