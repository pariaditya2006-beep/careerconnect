import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
 owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
 title: { type: String, required: true, trim: true }, description: { type: String, required: true },
 type: { type: String, enum: ['Internship','Full-time','Part-time','Contract'], default: 'Full-time' },
 location: { type: String, required: true }, workMode: { type: String, enum: ['Remote','On-site','Hybrid'], default: 'On-site' },
 salary: String, skills: [String], eligibility: String, deadline: Date,
 status: { type: String, enum: ['draft','published','closed','reported'], default: 'published' }
}, { timestamps: true });
export default mongoose.model('Job', schema);
