import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  googleId: { type: String, index: true },
  email: { type: String, index: true },
  name: String,
  avatar: String,
  provider: { type: String, default: 'google' },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
