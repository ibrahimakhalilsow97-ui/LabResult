
import { ArrowUpRight, ClipboardCheck, FlaskConical, Users } from 'lucide-react';

export default function Dashboard({ patients = [], results = [], onNavigate }) {
  const safePatients = Array.isArray(patients) ? patients : [];
  const safeResults = Array.isArray(results) ? results : [];

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <>
      <div className="welcome">
        <div>
          <span className="eyebrow">TABLEAU DE BORD</span>
          <h1>Bonjour, bienvenue sur LabResult</h1>
          <p>Suivez les patients et les résultats du laboratoire en un seul endroit.</p>
        </div>
        <div className="today-chip">{today}</div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon blue"><Users size={20}/></div>
          <span>Patients enregistrés</span>
          <strong>{safePatients.length}</strong>
          <small>Dossiers patients</small>
        </article>

        <article className="stat-card">
          <div className="stat-icon green"><ClipboardCheck size={20}/></div>
          <span>Résultats saisis</span>
          <strong>{safeResults.length}</strong>
          <small>Analyses enregistrées</small>
        </article>

        <article className="stat-card">
          <div className="stat-icon violet"><FlaskConical size={20}/></div>
          <span>Analyses différentes</span>
          <strong>{new Set(safeResults.map(r => r.testName)).size}</strong>
          <small>Types d'examens</small>
        </article>
      </div>

      <section className="panel quick-panel">
        <div>
          <span className="eyebrow">ACCÈS RAPIDE</span>
          <h2>Que souhaitez-vous faire ?</h2>
          <p>Choisissez une action pour continuer votre travail.</p>
        </div>

        <div className="quick-actions">
          <button onClick={() => onNavigate('patients')}>
            <Users size={19}/>
            <span>
              <b>Gérer les patients</b>
              <small>Consulter et ajouter des dossiers</small>
            </span>
            <ArrowUpRight size={17}/>
          </button>

          <button onClick={() => onNavigate('results')}>
            <ClipboardCheck size={19}/>
            <span>
              <b>Consulter les résultats</b>
              <small>Voir les analyses enregistrées</small>
            </span>
            <ArrowUpRight size={17}/>
          </button>
        </div>
      </section>

      <p className="disclaimer">
        Application de démonstration : utilisez uniquement des données fictives.
        Les résultats affichés ne constituent pas une validation biologique.
      </p>
    </>
  );
}
