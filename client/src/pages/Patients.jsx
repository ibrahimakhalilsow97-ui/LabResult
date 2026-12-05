import { Search, UserPlus, Users } from 'lucide-react';
import { useMemo, useState } from 'react';

export default function Patients({ patients, onAdd }) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => patients.filter(p => `${p.fullName} ${p.patientCode}`.toLowerCase().includes(search.toLowerCase())), [patients, search]);
  return <>
    <div className="page-heading"><div><span className="eyebrow">DOSSIERS</span><h1>Patients</h1><p>Enregistrez et retrouvez les dossiers des patients.</p></div><button className="button primary" onClick={onAdd}><UserPlus size={17}/> Ajouter un patient</button></div>
    <section className="panel"><div className="table-toolbar"><div><h2>Liste des patients</h2><span>{patients.length} patient(s)</span></div><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un patient…" /></div></div>
      {filtered.length ? <div className="table-wrap"><table><thead><tr><th>Patient</th><th>Code</th><th>Âge</th><th>Sexe</th><th>Enregistré le</th></tr></thead><tbody>{filtered.map(p => <tr key={p._id}><td><div className="patient-cell"><div className="avatar">{p.fullName.split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase()}</div><b>{p.fullName}</b></div></td><td>{p.patientCode || '—'}</td><td>{p.age} ans</td><td>{p.sex === 'M' ? 'Masculin' : p.sex === 'F' ? 'Féminin' : 'Autre'}</td><td>{new Date(p.createdAt).toLocaleDateString('fr-FR')}</td></tr>)}</tbody></table></div> : <div className="empty-state"><Users size={30}/><b>{search ? 'Aucun patient trouvé' : 'Aucun patient enregistré'}</b><span>{search ? 'Essayez un autre terme.' : 'Ajoutez votre premier patient pour commencer.'}</span>{!search && <button className="button primary" onClick={onAdd}>Ajouter un patient</button>}</div>}
    </section>
  </>;
}
