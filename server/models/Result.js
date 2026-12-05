import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  testName: { type: String, required: true, trim: true },
  value: { type: String, required: true, trim: true },
  unit: { type: String, required: true, trim: true },
  referenceRange: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, default: '' },
  performedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Result', resultSchema);
