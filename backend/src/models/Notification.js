import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
 message: { type: String, required: true }, readAt: { type: Date, default: null }
}, { timestamps: true });
export default mongoose.model('Notification', schema);
