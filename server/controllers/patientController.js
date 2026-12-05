import Patient from '../models/Patient.js';

export async function getPatients(_req, res, next) {
  try { res.json(await Patient.find().sort({ createdAt: -1 })); }
  catch (error) { next(error); }
}

export async function createPatient(req, res, next) {
  try {
    const { fullName, age, sex, patientCode } = req.body;
    if (!fullName || age === undefined || !sex) return res.status(400).json({ message: 'Nom, âge et sexe sont obligatoires.' });
    const patient = await Patient.create({ fullName, age, sex, patientCode });
    res.status(201).json(patient);
  } catch (error) { next(error); }
}
