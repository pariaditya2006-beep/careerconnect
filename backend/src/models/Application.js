import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
 candidate: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
 resumeSnapshot: String, coverLetter: String,
 status: { type: String, enum: ['Applied','Shortlisted','Interview','Rejected','Hired'], default: 'Applied' },
 recruiterNote: String, appliedAt: { type: Date, default: Date.now }
}, { timestamps: true });
schema.index({ job: 1, candidate: 1 }, { unique: true });
export default mongoose.model('Application', schema);
