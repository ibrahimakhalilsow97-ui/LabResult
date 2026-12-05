import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0, max: 130 },
  sex: { type: String, enum: ['F', 'M', 'Autre'], required: true },
  patientCode: { type: String, trim: true, default: '' }
}, { timestamps: true });

export default mongoose.model('Patient', patientSchema);
