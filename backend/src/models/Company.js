import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
 name: { type: String, required: true }, description: String, website: String, logoUrl: String,
 recruiterName: String, verificationStatus: { type: String, enum: ['pending','verified','rejected'], default: 'pending' }
}, { timestamps: true });
export default mongoose.model('Company', schema);
