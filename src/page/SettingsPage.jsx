import { useState } from 'react';
import { DEFAULT_SETTINGS } from '../services/dashboardPreferences';
import { useDashboard } from '../services/dashboardState';
import { PageHeader, Card, Button, Select, Notice, Dialog } from '../../UI/DashboardUI';
import { path } from '../../UI/navigation';

function SettingRow({ title, description, children }) {
  return <div className="le-setting-row">
    <div>
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
    <div className="le-setting-control">{children}</div>
  </div>;
}

export default function SettingsPage() {
  const { settings, setSettings, notify } = useDashboard();
  const [draft, setDraft] = useState({ ...settings });
  const [confirm, setConfirm] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);

  function save() {
    setSettings({ ...draft });
    notify('Settings saved.');
  }

  function restoreDefaults() {
    setDraft({ ...DEFAULT_SETTINGS });
    setSettings({ ...DEFAULT_SETTINGS });
    setConfirm(false);
    notify('Default settings restored.');
  }

  return <div className="le-page">
    <PageHeader
      kicker="WORKSPACE / SETTINGS"
      title="Settings"
      description="Manage your language, report, and notification preferences."
    />
    <Notice title="Market data unavailable">
      Analysis preferences will be available when a data source is connected.
    </Notice>
    <Card title="General preferences" description="Choose how the workspace presents information.">
      <SettingRow title="Language" description="Select the workspace language.">
        <Select value={draft.language} onChange={event => setDraft(value => ({ ...value, language: event.target.value }))}>
          <option>English</option>
        </Select>
      </SettingRow>
      <SettingRow title="Default export format" description="Choose a preferred report format.">
        <Select value={draft.exportFormat} onChange={event => setDraft(value => ({ ...value, exportFormat: event.target.value }))}>
          <option value="CSV">CSV spreadsheet</option>
          <option value="PDF">PDF (browser print)</option>
        </Select>
      </SettingRow>
    </Card>
    <Card title="Notifications" description="Choose which workspace notifications you prefer.">
      <SettingRow title="Email preferences" description="Select the notification types you want to receive.">
        <Select value={draft.emailPreferences} onChange={event => setDraft(value => ({ ...value, emailPreferences: event.target.value }))}>
          <option>Account only</option>
          <option>Analysis updates</option>
          <option>None</option>
        </Select>
      </SettingRow>
    </Card>
    <Card title="Account" description="Manage your profile and account settings.">
      <SettingRow title="Profile information" description="Update your personal and organization details.">
        <Button variant="secondary" to={path('profile')} icon="user">Manage profile</Button>
      </SettingRow>
      <SettingRow title="Password" description="Password changes are handled by your authentication provider.">
        <span className="le-fixed-value">Authentication provider required</span>
      </SettingRow>
    </Card>
    <div className="le-actions">
      <Button variant="secondary" disabled={!dirty} onClick={() => setDraft({ ...settings })}>Cancel</Button>
      <Button disabled={!dirty} onClick={save}>Save changes</Button>
      <Button variant="ghost" onClick={() => setConfirm(true)}>Restore defaults</Button>
    </div>
    {confirm && <Dialog title="Restore default settings?" onClose={() => setConfirm(false)} footer={<>
      <Button variant="secondary" onClick={() => setConfirm(false)}>Cancel</Button>
      <Button onClick={restoreDefaults}>Restore defaults</Button>
    </>}>
      <p>This resets your workspace preferences.</p>
    </Dialog>}
  </div>;
}
