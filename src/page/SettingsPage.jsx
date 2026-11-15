import React, { useState } from 'react';
import { useDashboard } from '../services/DashboardContext';
import { DEFAULT_SETTINGS, DEFAULT_WEIGHTS, validWeights } from '../services/dashboardData';
import { PageHeader, Card, Button, Field, ProductSelect, RegionSelect, Select, WeightEditor, Notice, Icon, Dialog, path } from '../../UI/DashboardUI';
function SettingRow({ title, description, children }) {
    return <div className="le-setting-row">
      <div>
        <strong>
          {title}
        </strong>
        <p>
          {description}
        </p>
      </div>
      <div className="le-setting-control">
        {children}
      </div>
    </div>;
}
export default function SettingsPage() {
    const { settings, setSettings, notify } = useDashboard();
    const [draft, setDraft] = useState(() => ({ ...settings, weights: { ...DEFAULT_WEIGHTS, ...settings.weights } }));
    const [tab, setTab] = useState('general'), [confirm, setConfirm] = useState(false);
    const update = (key, value) => setDraft(s => ({ ...s, [key]: value }));
    const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
    const tabs = [['general', 'General'], ['ranking', 'Ranking preferences'], ['data', 'Data & sources'], ['exports', 'Reports & exports'], ['account', 'Account & security']];
    const jump = id => { setTab(id); document.getElementById(`le-settings-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const save = () => {
        if (validWeights(draft.weights)) {
            setSettings({ ...draft, weights: { ...draft.weights } });
            notify('Settings saved. Defaults apply to new analyses.');
        }
    };
    return <div className="le-page">
      <PageHeader kicker="WORKSPACE / SETTINGS" title="Settings" description="Make LankaExport Intelligence work the way you do. Manage your analysis defaults, account and data preferences." action={dirty ? <Button disabled={!validWeights(draft.weights)} onClick={save}>Save changes</Button> : null}/>
      <div className="le-tabs">
        {tabs.map(([id, label]) => <button className={tab === id ? 'is-active' : ''} key={id} onClick={() => jump(id)}>
          {label}
        </button>)}
      </div>
      <Card id="le-settings-general" title="General preferences" description="Choose the defaults used when you start a new analysis.">
        <SettingRow title="Default product" description="Used to preselect a product in new analyses.">
          <ProductSelect value={draft.productId} onChange={v => update('productId', v)}/>
        </SettingRow>
        <SettingRow title="Display currency" description="The demo uses USD. More currencies require backend exchange-rate data.">
          <Select value={draft.currency} onChange={e => update('currency', e.target.value)}>
            <option>USD</option>
          </Select>
        </SettingRow>
        <SettingRow title="Default market region" description="Choose the initial scope for market exploration.">
          <RegionSelect value={draft.region} onChange={v => update('region', v)}/>
        </SettingRow>
        <SettingRow title="Language" description="The supplied frontend uses English.">
          <Select value={draft.language} onChange={e => update('language', e.target.value)}>
            <option>English</option>
          </Select>
        </SettingRow>
      </Card>
      <Card id="le-settings-ranking" title="Ranking preferences" description="Default Ranking Preset · Illustrative weights; adjust them for each analysis.">
        <WeightEditor weights={draft.weights} onChange={v => update('weights', v)} onReset={() => update('weights', { ...DEFAULT_WEIGHTS })}/>
        <Notice title="Default vs. current analysis">These weights are used for new analyses. Existing results and saved snapshots are preserved. You can customize weights for one analysis without changing the global preset.</Notice>
        <div className="le-actions">
          <Button variant="secondary" onClick={() => update('weights', { ...DEFAULT_WEIGHTS })}>Reset to default</Button>
          <Button disabled={!validWeights(draft.weights)} onClick={() => { setSettings(s => ({ ...s, weights: { ...draft.weights } })); notify('Default ranking preset saved.'); }}>Save ranking preset</Button>
        </div>
      </Card>
      <Card id="le-settings-data" title="Data & sources" description="Keep recommendations transparent and consistent with available historical datasets.">
        <SettingRow title="Reference period" description="Use compatible reference years when ranking markets.">
          <Select value={draft.period} onChange={e => update('period', e.target.value)}>
            <option>Latest compatible</option>
          </Select>
        </SettingRow>
        <SettingRow title="Incomplete data" description="Never rank a market when coverage is insufficient.">
          <span className="le-fixed-value"><Icon name="check" size={16}/> Show coverage warning</span>
        </SettingRow>
        <SettingRow title="Source information" description="Include source names and reference years in analysis views.">
          <span className="le-fixed-value"><Icon name="check" size={16}/> Always show</span>
        </SettingRow>
      </Card>
      <Card id="le-settings-exports" title="Reports & exports" description="Set preferences for reports and saved analysis outputs.">
        <SettingRow title="Default export format" description="Choose the format used when preparing a new report.">
          <Select value={draft.exportFormat} onChange={e => update('exportFormat', e.target.value)}>
            <option value="CSV">CSV spreadsheet</option>
            <option value="PDF">PDF (browser print)</option>
          </Select>
        </SettingRow>
        <SettingRow title="Include methodology" description="Add criteria weights, source notes and limitations.">
          <label className="le-switch">
            <input aria-label="Include methodology" type="checkbox" checked={draft.includeMethodology} onChange={e => update('includeMethodology', e.target.checked)}/>
            <span />
            <strong>
              {draft.includeMethodology ? 'On' : 'Off'}
            </strong>
          </label>
        </SettingRow>
        <SettingRow title="Include data coverage" description="Show missing or outdated indicators in exported results.">
          <label className="le-switch">
            <input aria-label="Include data coverage" type="checkbox" checked={draft.includeCoverage} onChange={e => update('includeCoverage', e.target.checked)}/>
            <span />
            <strong>
              {draft.includeCoverage ? 'On' : 'Off'}
            </strong>
          </label>
        </SettingRow>
      </Card>
      <Card id="le-settings-account" title="Account & security" description="Manage your personal account and privacy preferences.">
        <SettingRow title="Profile information" description="Update your name and exporter details.">
          <Button variant="secondary" to={path('profile')} icon="user">Manage profile</Button>
        </SettingRow>
        <SettingRow title="Password" description="Password changes require your authentication backend.">
          <span className="le-fixed-value">Backend integration required</span>
        </SettingRow>
        <SettingRow title="Email preferences" description="Store your preferred notification frequency (demo only).">
          <Select value={draft.emailPreferences} onChange={e => update('emailPreferences', e.target.value)}>
            <option>Account only</option>
            <option>Analysis updates</option>
            <option>None</option>
          </Select>
        </SettingRow>
        <SettingRow title="Privacy & data" description="Profile details and saved research are stored locally in this demo.">
          <Button variant="secondary" to={path('profile')}>Manage account data</Button>
        </SettingRow>
      </Card>
      <div className="le-actions">
        <Button variant="secondary" onClick={() => setDraft({ ...settings, weights: { ...settings.weights } })}>Cancel</Button>
        <Button disabled={!validWeights(draft.weights) || !dirty} onClick={save}>Save changes</Button>
        <Button variant="ghost" onClick={() => setConfirm(true)}>Restore all defaults</Button>
      </div>
      <p className="le-small le-muted">Settings are local demo preferences. Saved analyses retain their original criteria and data snapshot.</p>
      {confirm && <Dialog title="Restore default settings?" onClose={() => setConfirm(false)} footer={<>
        <Button variant="secondary" onClick={() => setConfirm(false)}>Cancel</Button>
        <Button onClick={() => { const defaults = { ...DEFAULT_SETTINGS, weights: { ...DEFAULT_WEIGHTS } }; setDraft(defaults); setSettings(defaults); setConfirm(false); notify('Default settings restored.'); }}>Restore defaults</Button>
      </>}>
        <p>This resets your application preferences and ranking preset. Saved analyses and profile information will not be deleted.</p>
      </Dialog>}
    </div>;
}

