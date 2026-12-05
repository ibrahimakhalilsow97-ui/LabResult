import { useState } from 'react';
import { X } from 'lucide-react';

export default function ResultForm({ patients, onClose, onSave }) {
  const [form, setForm] = useState({ patient: patients[0]?._id || '', testName: 'Glycémie', value: '', unit: 'g/L', referenceRange: '', notes: '', performedAt: new Date().toISOString().slice(0, 10) });
  const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) { e.preventDefault(); setBusy(true); setError(''); try { await onSave(form); onClose(); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="modal">
    <div className="modal-head"><div><span className="eyebrow">SAISIE BIOLOGIQUE</span><h2>Nouveau résultat</h2></div><button className="icon-button" onClick={onClose} aria-label="Fermer"><X size={19}/></button></div>
    {patients.length === 0 ? <p className="empty-note">Ajoutez d'abord un patient pour saisir un résultat.</p> : <form onSubmit={submit} className="form-grid">
      <label className="full">Patient<select name="patient" value={form.patient} onChange={change} required>{patients.map(p => <option key={p._id} value={p._id}>{p.fullName} {p.patientCode ? `— ${p.patientCode}` : ''}</option>)}</select></label>
      <label className="full">Analyse<select name="testName" value={form.testName} onChange={change}><option>Glycémie</option><option>Hémoglobine</option><option>Créatinine</option><option>CRP</option><option>Urée</option><option>Cholestérol total</option><option>Autre analyse</option></select></label>
      <label>Résultat<input name="value" value={form.value} onChange={change} placeholder="Ex. 1,10" required /></label>
      <label>Unité<input name="unit" value={form.unit} onChange={change} placeholder="g/L" required /></label>
      <label>Valeurs de référence<input name="referenceRange" value={form.referenceRange} onChange={change} placeholder="Ex. 0,70–1,10" /></label>
      <label>Date de l'analyse<input name="performedAt" type="date" value={form.performedAt} onChange={change} /></label>
      <label className="full">Commentaire (facultatif)<textarea name="notes" value={form.notes} onChange={change} rows="2" placeholder="Observation…" /></label>
      {error && <p className="form-error full">{error}</p>}
      <div className="form-actions full"><button type="button" className="button secondary" onClick={onClose}>Annuler</button><button className="button primary" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer le résultat'}</button></div>
    </form>}
  </section></div>;
}
