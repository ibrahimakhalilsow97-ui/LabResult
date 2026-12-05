import Result from '../models/Result.js';

export async function getResults(_req, res, next) {
  try {
    const results = await Result.find().populate('patient', 'fullName patientCode age sex').sort({ performedAt: -1 });
    res.json(results);
  } catch (error) { next(error); }
}

export async function createResult(req, res, next) {
  try {
    const { patient, testName, value, unit, referenceRange, notes, performedAt } = req.body;
    if (!patient || !testName || value === undefined || !unit) return res.status(400).json({ message: 'Patient, analyse, résultat et unité sont obligatoires.' });
    const result = await Result.create({ patient, testName, value, unit, referenceRange, notes, performedAt });
    await result.populate('patient', 'fullName patientCode age sex');
    res.status(201).json(result);
  } catch (error) { next(error); }
}

export async function deleteResult(req, res, next) {
  try {
    const deleted = await Result.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Résultat introuvable.' });
    res.json({ message: 'Résultat supprimé.' });
  } catch (error) { next(error); }
}
