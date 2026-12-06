import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = Router();
const makeToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
router.post('/register', async (req,res,next) => {
 try {
  const { name,email,password,role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message:'Name, email and password are required' });
  if (password.length < 6) return res.status(400).json({ message:'Password must be at least 6 characters' });
  if (role && !['candidate','employer'].includes(role)) return res.status(400).json({ message:'Choose candidate or employer role' });
  if (await User.findOne({ email })) return res.status(409).json({ message:'Email is already registered' });
  const hash = await bcrypt.hash(password, 12);
  const user = await User.create({ name,email,password:hash,role:role || 'candidate' });
  res.status(201).json({ token:makeToken(user._id), user:{ id:user._id,name:user.name,email:user.email,role:user.role } });
 } catch(e){ next(e); }
});
router.post('/login', async (req,res,next) => {
 try {
  const { email,password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await bcrypt.compare(password || '',user.password))) return res.status(401).json({ message:'Email or password is incorrect' });
  if (!user.isActive) return res.status(403).json({ message:'This account has been disabled' });
  res.json({ token:makeToken(user._id), user:{ id:user._id,name:user.name,email:user.email,role:user.role } });
 } catch(e){ next(e); }
});
router.get('/me', protect, (req,res) => res.json({ user:{ id:req.user._id,name:req.user.name,email:req.user.email,role:req.user.role } }));
export default router;
