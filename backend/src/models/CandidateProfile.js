import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
 phone: String, education: String, skills: [String], experience: String,
 portfolio: String, github: String, linkedin: String, resumeUrl: String, resumeName: String
}, { timestamps: true });
export default mongoose.model('CandidateProfile', schema);
