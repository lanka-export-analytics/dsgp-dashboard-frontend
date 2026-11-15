import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../services/DashboardContext';
import { getProduct, fmt } from '../services/dashboardData';
import { PageHeader, Card, Button, Search, Field, Select, Table, Badge, Empty, Dialog, Input, Icon, path, Notice } from '../../UI/DashboardUI';
export default function SavedAnalysesPage() {
    const { saved, setSaved, openSaved, notify } = useDashboard();
    const [query, setQuery] = useState(''), [sort, setSort] = useState('new'), [dialog, setDialog] = useState(null), [newName, setNewName] = useState('');
    const navigate = useNavigate();
    const list = useMemo(() => saved.filter(s => `${s.name} ${getProduct(s.productId).name} ${s.region}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'old' ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt)), [saved, query, sort]);
    const open = s => { openSaved(s); navigate(path('rankings')); };
    function duplicate(s) { setSaved(v => [{ ...s, id: globalThis.crypto?.randomUUID?.() || String(Date.now()), name: s.name + ' (copy)', createdAt: new Date().toISOString() }, ...v]); notify('Analysis duplicated.'); }
    return <div className="le-page">
      <PageHeader kicker="WORKSPACE / SAVED RESEARCH" title="Your market research, all in one place." description="Return to previous shortlists, compare scenarios and keep the exact settings behind each analysis." action={<Button to={path('products')} icon="plus">New analysis</Button>}/>
      <Card title="Saved analyses" description={`${saved.length} ${saved.length === 1 ? 'analysis' : 'analyses'} stored in this browser. Each item preserves its data snapshot and weights.`}>
        <div className="le-filter-grid le-saved-filters">
          <Search value={query} onChange={setQuery} placeholder="Search saved analyses…"/>
          <Field label="Sort by">
            <Select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="new">Newest first</option>
              <option value="old">Oldest first</option>
              <option value="name">Name A–Z</option>
            </Select>
          </Field>
        </div>
        {list.length ? <Table headers={['Analysis name', 'Product', 'Region', 'Saved date', 'Top score', 'Actions']}>
          {list.map(s => <tr key={s.id}>
            <td>
              <button className="le-text-btn" onClick={() => open(s)}>
                {s.name}
              </button>
              <small className="le-table-sub">Snapshot · Demo</small>
            </td>
            <td>
              {getProduct(s.productId).name}
            </td>
            <td>
              {s.region}
            </td>
            <td>
              {new Date(s.createdAt).toLocaleDateString()}
            </td>
            <td>
              <Badge tone="green">
                {s.snapshot?.rows?.find(m => m.eligible)?.score == null ? '—' : `${fmt(s.snapshot.rows.find(m => m.eligible).score)}/100`}
              </Badge>
            </td>
            <td>
              <div className="le-table-actions">
                <Button variant="secondary" onClick={() => open(s)}>Open</Button>
                <button className="le-icon-btn" title="Rename" aria-label={`Rename ${s.name}`} onClick={() => { setNewName(s.name); setDialog({ type: 'rename', item: s }); }}>
                  <Icon name="edit" size={16}/>
                </button>
                <button className="le-icon-btn" title="Duplicate" aria-label={`Duplicate ${s.name}`} onClick={() => duplicate(s)}>
                  <Icon name="plus" size={16}/>
                </button>
                <button className="le-icon-btn le-danger-text" title="Delete" aria-label={`Delete ${s.name}`} onClick={() => setDialog({ type: 'delete', item: s })}>
                  <Icon name="trash" size={16}/>
                </button>
              </div>
            </td>
          </tr>)}
        </Table> : <Empty title={saved.length ? 'No matching analyses' : 'No saved analyses yet'} description={saved.length ? 'Try another search.' : 'Create a product analysis and save your shortlist to start a research library.'} action={!saved.length && <Button to={path('products')} icon="plus">Start new analysis</Button>}/>}
      </Card>
      <Notice title="Reproducible research">Opening a saved analysis restores its original demo data snapshot and ranking weights. Changes to default Settings affect new analyses, not existing saved snapshots.</Notice>
      {dialog && <Dialog title={dialog.type === 'rename' ? 'Rename analysis' : 'Delete analysis?'} onClose={() => setDialog(null)} footer={<>
        <Button variant="secondary" onClick={() => setDialog(null)}>Cancel</Button>
        <Button variant={dialog.type === 'delete' ? 'danger' : 'primary'} disabled={dialog.type === 'rename' && !newName.trim()} onClick={() => {
                    if (dialog.type === 'delete') {
                        setSaved(v => v.filter(s => s.id !== dialog.item.id));
                        notify('Analysis deleted.');
                    }
                    else {
                        setSaved(v => v.map(s => s.id === dialog.item.id ? { ...s, name: newName.trim() } : s));
                        notify('Analysis renamed.');
                    }
                    setDialog(null);
                }}>
          {dialog.type === 'delete' ? 'Delete analysis' : 'Save name'}
        </Button>
      </>}>
        {dialog.type === 'rename' ? <Field label="Analysis name">
          <Input value={newName} onChange={e => setNewName(e.target.value)} autoFocus maxLength={100}/>
        </Field> : <p>“{dialog.item.name}” will be removed from this browser's saved research. This action cannot be undone.</p>}
      </Dialog>}
    </div>;
}

