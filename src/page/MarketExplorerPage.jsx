import { DataUnavailablePage } from '../../UI/DashboardUI';

export default function MarketExplorerPage() {
  return <DataUnavailablePage
    kicker="DISCOVER / MARKETS"
    title="Market Explorer"
    description="Market profiles and filters require a connected market data source."
  />;
}
