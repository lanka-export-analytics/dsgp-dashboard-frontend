import { PageHeader, Card, Button, Notice, Icon } from '../../UI/DashboardUI';
import { path } from '../../UI/navigation';

const sections = [
  ['Market Explorer', 'Browse destination markets when a market data source is connected.', 'markets', 'globe'],
  ['Product analysis', 'Start an analysis when product and market data are available.', 'products', 'box'],
  ['Country comparison', 'Compare destination markets after results are available.', 'compare', 'compare'],
  ['Reports', 'Prepare reports from available analysis results.', 'reports', 'report'],
];

export default function HelpGuidancePage() {
  return <div className="le-page">
    <PageHeader
      kicker="WORKSPACE / HELP"
      title="Help & Guidance"
      description="Find workspace sections and learn what is needed to use them."
    />
    <Notice title="Data source not connected">
      Market analysis pages will remain empty until a production data source is configured.
    </Notice>
    <Card title="Workspace sections" description="Open a section to see its current status.">
      {sections.map(([title, description, route, icon]) => <div className="le-help-row" key={title}>
        <div className="le-iconbox">
          <Icon name={icon}/>
        </div>
        <div className="le-grow">
          <strong>{title}</strong>
          <p>{description}</p>
        </div>
        <Button variant="secondary" to={path(route)} icon="arrow">Open section</Button>
      </div>)}
    </Card>
    <Card title="Account and preferences" description="Manage personal and workspace settings.">
      <div className="le-actions">
        <Button variant="secondary" to={path('profile')} icon="user">User profile</Button>
        <Button variant="secondary" to={path('settings')} icon="settings">Settings</Button>
      </div>
    </Card>
  </div>;
}
