import { useState } from 'react';
import { X } from 'lucide-react';

export default function PatientForm({ onClose, onSave }) {
  const [form, setForm] = useState({ fullName: '', age: '', sex: 'M', patientCode: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try { await onSave({ ...form, age: Number(form.age) }); onClose(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="modal">
    <div className="modal-head"><div><span className="eyebrow">DOSSIER PATIENT</span><h2>Ajouter un patient</h2></div><button className="icon-button" onClick={onClose} aria-label="Fermer"><X size={19}/></button></div>
    <form onSubmit={submit} className="form-grid">
      <label className="full">Nom complet<input name="fullName" value={form.fullName} onChange={change} placeholder="Ex. Amadou Diallo" required /></label>
      <label>Âge<input name="age" type="number" min="0" max="130" value={form.age} onChange={change} placeholder="35" required /></label>
      <label>Sexe<select name="sex" value={form.sex} onChange={change}><option value="M">Masculin</option><option value="F">Féminin</option><option value="Autre">Autre</option></select></label>
      <label className="full">Code patient (facultatif)<input name="patientCode" value={form.patientCode} onChange={change} placeholder="Ex. PAT-001" /></label>
      {error && <p className="form-error full">{error}</p>}
      <div className="form-actions full"><button type="button" className="button secondary" onClick={onClose}>Annuler</button><button className="button primary" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer le patient'}</button></div>
    </form>
  </section></div>;
}
