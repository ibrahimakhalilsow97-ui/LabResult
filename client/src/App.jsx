import { useCallback, useEffect, useState } from 'react';
import { Bell, Menu, Plus, RefreshCw } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import PatientForm from './components/PatientForm.jsx';
import ResultForm from './components/ResultForm.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Patients from './pages/Patients.jsx';
import Results from './pages/Results.jsx';
import { api } from './services/api.js';
import './styles.css';

export default function App() {
  const [active, setActive] = useState('dashboard');
  const [patients, setPatients] = useState([]); const [results, setResults] = useState([]);
  const [modal, setModal] = useState(''); const [loading, setLoading] = useState(true);
  const [error, setError] = useState(''); const [mobileMenu, setMobileMenu] = useState(false);
  const refresh = useCallback(async () => {
    setLoading(true); setError('');
    try { const [p, r] = await Promise.all([api.getPatients(), api.getResults()]); setPatients(p); setResults(r); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  async function addPatient(payload) { await api.createPatient(payload); await refresh(); }
  async function addResult(payload) { await api.createResult(payload); await refresh(); }
  async function deleteResult(id) { if (!window.confirm('Supprimer ce résultat ?')) return; try { await api.deleteResult(id); await refresh(); } catch (e) { setError(e.message); } }
  const titles = { dashboard: 'Vue générale', patients: 'Patients', results: 'Résultats' };
  return <div className="app-shell">
    <div className={`mobile-overlay ${mobileMenu ? 'show' : ''}`} onClick={() => setMobileMenu(false)} />
    <div className={`sidebar-wrap ${mobileMenu ? 'open' : ''}`}><Sidebar active={active} onChange={(v) => { setActive(v); setMobileMenu(false); }} /></div>
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={20}/></button><span>Laboratoire <b>/ {titles[active]}</b></span></div><div className="topbar-right"><span className="status-dot"><i/> Système de démonstration</span><button className="icon-button" onClick={refresh} title="Actualiser"><RefreshCw size={17}/></button><button className="icon-button" title="Notifications"><Bell size={17}/></button><div className="user-avatar">LB</div></div></header>
      <div className="content-area">
        {error && <div className="alert-error">{error} <button onClick={refresh}>Réessayer</button></div>}
        {loading ? <div className="loading-state"><RefreshCw className="spin"/> Chargement des données…</div> : <>
          {active === 'dashboard' && <Dashboard patients={patients} results={results} onNavigate={setActive}/>}
          {active === 'patients' && <Patients patients={patients} onAdd={() => setModal('patient')}/>}
          {active === 'results' && <Results results={results} onAdd={() => setModal('result')} onDelete={deleteResult}/>}
        </>}
        <footer className="footer"><span>© 2026 LabResult</span><span>Application pédagogique MERN</span></footer>
      </div>
    </main>
    {modal === 'patient' && <PatientForm onClose={() => setModal('')} onSave={addPatient}/>}
    {modal === 'result' && <ResultForm patients={patients} onClose={() => setModal('')} onSave={addResult}/>}
    {active === 'dashboard' && !loading && <button className="floating-add" title="Ajouter un patient" onClick={() => setModal('patient')}><Plus size={21}/></button>}
  </div>;
}
