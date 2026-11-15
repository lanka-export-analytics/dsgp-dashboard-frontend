import { CRITERIA, getProduct, DEMO, SOURCE_NOTES } from './dashboardData';
// Prevent formula-like user text from being evaluated by spreadsheet applications.
const escape = value => {
    let v = String(value ?? '');
    if (typeof value === 'string' && /^[=+\-@\t\r]/.test(v))
        v = "'" + v;
    return '"' + v.replace(/"/g, '""') + '"';
};
export function downloadCSV({ rows, productId, weights, reportTitle = 'LankaExport market analysis', referenceYear = DEMO.referenceYear, includeMethodology = true, includeCoverage = true }) {
    const lines = [['Demo data — illustrative only, not official trade statistics'], ['Report', reportTitle], ['Product', getProduct(productId).name], ['Reference year', referenceYear], ['Rank', 'Market', 'Score', 'Demand', 'Tariffs', 'Non-tariff barriers', 'Logistics', 'Country risk', 'Exchange-rate risk', ...(includeCoverage ? ['Data coverage (%)'] : [])]];
    for (const r of rows)
        lines.push([r.rank ?? 'Not ranked', r.name, r.score == null ? '' : r.score.toFixed(2), ...CRITERIA.map(c => r.indicators[c.key] ?? ''), ...(includeCoverage ? [r.coverage] : [])]);
    if (includeMethodology) {
        lines.push([], ['Criteria', 'Weight (%)'], ...CRITERIA.map(c => [c.label, weights[c.key]]), ['Method', 'Illustrative weighted sum, not validated research model'], ['Limitation', 'Verify sources, years and regulations independently.']);
    }
    if (includeCoverage) {
        lines.push([], ['Planned data source', 'Purpose'], ...SOURCE_NOTES.map(s => [s.name, s.use]), ['Data status', 'Synthetic fixtures. These planned sources are not the sources of the sample figures.']);
    }
    const csv = lines.map(row => row.map(escape).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `lankaexport-${productId}-demo-report.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
