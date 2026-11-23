"""EDB export feature engineering. Run from DSGP root: python src/feature_engineering.py

EDB destination figures are Sri Lankan exports, NOT destination total imports.
Never interpret missing export values as zero. Prefer more recent publication editions.
"""
from pathlib import Path
import re
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / 'data' / 'raw'
OUT = ROOT / 'data' / 'processed'
OUT.mkdir(parents=True, exist_ok=True)

SOURCES = [
    ('edb_2020_product_market_2016_2020(1).csv', 2020),
    ('sri_lanka_export_product_market_2019_2023(1).csv', 2023),
    ('sri_lanka_export_2024_product_market_2020_2024(1).csv', 2024),
    ('product_market_2021_2025(2).csv', 2025),
]

def clean_text(x):
    if pd.isna(x): return None
    return re.sub(r'\s+', ' ', str(x)).strip()

def product_key(x):
    x = clean_text(x)
    if not x: return None
    u = x.upper()
    if u == 'TEA (TOTAL)' or u.startswith('TEA (TEA PACKETS, TEA BAGS, TEA IN BULK,'):
        return 'Tea (aggregate)'
    if u == 'CINNAMON': return 'Cinnamon'
    return x.title() if x.isupper() else x

def market_key(x):
    x = clean_text(x)
    if not x: return None
    aliases = {
        'USA': 'United States', 'UNITED STATES OF AMERICA': 'United States',
        'UAE': 'United Arab Emirates', 'RUSSIA': 'Russian Federation',
        'TURKEY': 'Turkey', 'TÜRKIYE': 'Turkey',
        'IRAN': 'Iran (Islamic Republic of)',
        'LIBYA': 'Libyan Arab Jamahiriya',
    }
    return aliases.get(x.upper(), x)

def read_source(filename, edition):
    d = pd.read_csv(RAW / filename, low_memory=False)
    d['source_file'] = filename
    d['source_edition'] = edition
    d['source_row'] = np.arange(2, len(d)+2)
    d['export_value_usd_million'] = pd.to_numeric(d['export_value_usd_million'], errors='coerce')
    d['year'] = pd.to_numeric(d['year'], errors='coerce')
    d['product_raw'] = d['product']
    d['market_raw'] = d['market']
    d['product'] = d['product'].map(product_key)
    d['market'] = d['market'].map(market_key)
    d['reported_row_type'] = d['row_type'] if 'row_type' in d else d.get('record_type')
    d['is_aggregate_product'] = d['product'].eq('Tea (aggregate)') | d['product'].str.startswith('Spices, Essential Oils', na=False)
    if 'product_is_aggregate' in d:
        d['is_aggregate_product'] = d['is_aggregate_product'] | d['product_is_aggregate'].fillna(False).astype(bool)
    d['is_market_total'] = d['market'].str.casefold().isin(['total','world','other countries','others','other markets'])
    d['is_non_detail_row'] = d['reported_row_type'].astype(str).str.lower().isin(['total','other_aggregate'])
    d['missing_required_key'] = d[['year','product','market']].isna().any(axis=1)
    d['invalid_value'] = d['export_value_usd_million'].isna() | (d['export_value_usd_million'] < 0)
    d['valid_observation'] = ~(d['missing_required_key'] | d['is_market_total'] | d['is_non_detail_row'] | d['invalid_value'])
    return d

raw = pd.concat([read_source(*s) for s in SOURCES], ignore_index=True, sort=False)
raw['year'] = raw['year'].astype('Int64')
raw['exclusion_reason'] = ''
for flag in ['missing_required_key','is_market_total','is_non_detail_row','invalid_value']:
    raw.loc[raw[flag], 'exclusion_reason'] += flag + ';'
raw.loc[~raw['valid_observation'], ['source_file','source_row','year','product_raw','market_raw','export_value_usd_million','exclusion_reason']].to_csv(OUT / 'excluded_records.csv', index=False)

valid = raw.loc[raw['valid_observation']].copy()
# Latest EDB edition has priority for each product-destination-year. Ties resolve
# deterministically, but conflict groups are kept for independent human review.
key = ['year','product','market']
counts = valid.groupby(key, dropna=False)['export_value_usd_million'].agg(['count','min','max']).reset_index()
conflicts = counts[(counts['count'] > 1) & ((counts['max'] - counts['min']).abs() > 0.000001)]
conflicts.to_csv(OUT/'overlap_conflicts.csv', index=False)
valid = valid.sort_values(['source_edition','source_file','source_row'], ascending=[False,True,True])
panel = valid.drop_duplicates(key, keep='first').copy()
panel['has_edition_conflict'] = pd.MultiIndex.from_frame(panel[key]).isin(pd.MultiIndex.from_frame(conflicts[key]))
panel = panel.sort_values(['product','market','year']).reset_index(drop=True)
panel['export_value_usd'] = panel['export_value_usd_million'] * 1_000_000
panel['prior_year'] = panel.groupby(['product','market'])['year'].shift(1)
panel['prior_export_usd_million'] = panel.groupby(['product','market'])['export_value_usd_million'].shift(1)
panel['yoy_export_growth_pct'] = np.where(
    (panel['year'] - panel['prior_year'] == 1) & (panel['prior_export_usd_million'] > 0),
    100*(panel['export_value_usd_million']/panel['prior_export_usd_million']-1), np.nan)
panel['log_export_value'] = np.log1p(panel['export_value_usd_million'])
panel['is_positive_export'] = panel['export_value_usd_million'] > 0
# CAGR requires same product-market and matching year exactly 3 years before.
prior3 = panel[key+['export_value_usd_million']].copy()
prior3['year'] = prior3['year'] + 3
prior3 = prior3.rename(columns={'export_value_usd_million':'export_3y_ago_usd_million'})
panel = panel.merge(prior3, on=key, how='left', validate='one_to_one')
panel['export_cagr_3y_pct'] = np.where(
    (panel['export_3y_ago_usd_million'] > 0) & (panel['export_value_usd_million'] > 0),
    100*((panel['export_value_usd_million']/panel['export_3y_ago_usd_million'])**(1/3)-1), np.nan)
# Report-covered market concentration only: EDB tables may contain top-N destinations.
panel['listed_market_total_usd_million'] = panel.groupby(['product','year'])['export_value_usd_million'].transform('sum')
panel['share_of_listed_markets_pct'] = np.where(panel['listed_market_total_usd_million']>0,
    100*panel['export_value_usd_million']/panel['listed_market_total_usd_million'],np.nan)
panel['report_coverage_caution'] = 'Listed destinations only; not necessarily global country coverage'
cols = ['year','product','market','export_value_usd_million','export_value_usd','log_export_value',
        'yoy_export_growth_pct','export_cagr_3y_pct','share_of_listed_markets_pct',
        'prior_year','prior_export_usd_million','export_3y_ago_usd_million',
        'is_aggregate_product','has_edition_conflict','source_edition','source_file',
        'source_table','pdf_page','reported_row_type','report_coverage_caution']
panel[cols].to_csv(OUT / 'export_market_panel_2016_2025.csv', index=False)

# One current record per product-market. Note that latest record may be older than 2025.
latest = panel.sort_values('year').drop_duplicates(['product','market'],keep='last').copy()
latest['data_age_years_from_2025'] = 2025-latest['year']
latest['growth_available'] = latest['yoy_export_growth_pct'].notna()
latest['cagr_available'] = latest['export_cagr_3y_pct'].notna()
latest['meets_2025_and_growth_criteria'] = (latest['year']==2025) & latest['growth_available']
latest[cols + ['data_age_years_from_2025','growth_available','cagr_available','meets_2025_and_growth_criteria']].to_csv(OUT / 'engineered_features.csv', index=False)
latest[latest['product'].isin(['Tea (aggregate)','Cinnamon'])][cols+['data_age_years_from_2025','meets_2025_and_growth_criteria']].to_csv(OUT / 'tea_cinnamon_features.csv',index=False)

# Context data are different analytical grains; deliberately avoid joining annual
# national product totals and national monthly exports to bilateral observations.
context_sources = [
  ('historical_product_2016_2025(2).csv','national_product_history_2016_2025.csv'),
  ('edb_2020_historical_products_2011_2020(1).csv','national_product_history_2011_2020_archive.csv'),
  ('monthly_merchandise_exports_2021_2025(2).csv','national_monthly_merchandise_2021_2025.csv'),
  ('trade_balance_by_market_2025(2).csv','country_trade_balance_2025.csv'),
]
for src,dst in context_sources:
    d = pd.read_csv(RAW/src)
    if 'product' in d: d['product_canonical'] = d['product'].map(product_key)
    if 'market' in d: d['market_canonical'] = d['market'].map(market_key)
    d['source_file'] = src
    d.to_csv(OUT/dst,index=False)

quality = pd.DataFrame([
    {'metric':'source_product_market_rows','value':len(raw)},
    {'metric':'excluded_rows','value':int((~raw['valid_observation']).sum())},
    {'metric':'valid_source_rows_before_dedup','value':len(valid)},
    {'metric':'unique_product_market_year_rows','value':len(panel)},
    {'metric':'edition_conflict_groups','value':len(conflicts)},
    {'metric':'latest_product_market_rows','value':len(latest)},
    {'metric':'latest_2025_rows','value':int((latest.year==2025).sum())},
    {'metric':'latest_yoy_growth_available','value':int(latest.growth_available.sum())},
    {'metric':'focus_tea_cinnamon_rows','value':int(latest['product'].isin(['Tea (aggregate)','Cinnamon']).sum())},
])
quality.to_csv(OUT/'quality_summary.csv',index=False)
print(quality.to_string(index=False))
print(f'Wrote processed data to: {OUT}')
