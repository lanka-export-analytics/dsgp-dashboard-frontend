import { DataUnavailablePage } from '../../UI/DashboardUI';

export default function CountryProfilePage() {
  return <DataUnavailablePage
    kicker="MARKET EXPLORER / COUNTRY PROFILE"
    title="Country profile"
    description="Country indicators and profile details require a connected market data source."
  />;
}
