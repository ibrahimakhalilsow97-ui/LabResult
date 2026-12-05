import { Activity, ClipboardList, FlaskConical, LayoutDashboard, Users } from 'lucide-react';

export default function Sidebar({ active, onChange }) {
  const items = [
    { id: 'dashboard', label: 'Vue générale', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'results', label: 'Résultats', icon: ClipboardList }
  ];
  return <aside className="sidebar">
    <div className="brand"><div className="brand-icon"><FlaskConical size={22} /></div><div><strong>LabResult</strong><span>Laboratoire médical</span></div></div>
    <p className="nav-caption">ESPACE DE TRAVAIL</p>
    <nav>{items.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item ${active === id ? 'active' : ''}`} onClick={() => onChange(id)}><Icon size={18} />{label}</button>)}</nav>
    <div className="sidebar-bottom"><Activity size={16} /><span>Version pédagogique 1.0</span></div>
  </aside>;
}
