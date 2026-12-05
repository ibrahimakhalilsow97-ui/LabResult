import { ClipboardList, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';

export default function Results({ results, onAdd, onDelete }) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => results.filter(r => `${r.patient?.fullName || ''} ${r.testName}`.toLowerCase().includes(search.toLowerCase())), [results, search]);
  return <>
    <div className="page-heading"><div><span className="eyebrow">BIOLOGIE</span><h1>Résultats</h1><p>Consultez les résultats biologiques saisis.</p></div><button className="button primary" onClick={onAdd}><Plus size={17}/> Saisir un résultat</button></div>
    <section className="panel"><div className="table-toolbar"><div><h2>Historique des résultats</h2><span>{results.length} résultat(s)</span></div><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Patient ou analyse…" /></div></div>
      {filtered.length ? <div className="table-wrap"><table><thead><tr><th>Patient</th><th>Analyse</th><th>Résultat</th><th>Référence</th><th>Date</th><th></th></tr></thead><tbody>{filtered.map(r => <tr key={r._id}><td><b>{r.patient?.fullName || 'Patient inconnu'}</b><small className="sub-cell">{r.patient?.patientCode || 'Sans code'}</small></td><td>{r.testName}</td><td><b>{r.value} {r.unit}</b></td><td>{r.referenceRange || '—'}</td><td>{new Date(r.performedAt).toLocaleDateString('fr-FR')}</td><td><button className="icon-button danger" title="Supprimer" onClick={() => onDelete(r._id)}><Trash2 size={16}/></button></td></tr>)}</tbody></table></div> : <div className="empty-state"><ClipboardList size={30}/><b>{search ? 'Aucun résultat trouvé' : 'Aucun résultat saisi'}</b><span>{search ? 'Essayez un autre terme.' : 'Enregistrez le premier résultat biologique.'}</span>{!search && <button className="button primary" onClick={onAdd}>Saisir un résultat</button>}</div>}
    </section>
  </>;
}
