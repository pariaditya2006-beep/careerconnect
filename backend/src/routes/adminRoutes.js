import { Router } from 'express';
import User from '../models/User.js';
import Job from '../models/Job.js';
import Company from '../models/Company.js';
import { protect, allow } from '../middleware/auth.js';
const router=Router();
router.use(protect,allow('admin'));
router.get('/summary',async(req,res)=>{
 const [users,jobs,companies]=await Promise.all([User.countDocuments(),Job.countDocuments(),Company.countDocuments()]);
 res.json({users,jobs,companies});
});
router.get('/users',async(req,res)=>res.json({users:await User.find().select('-password').sort({createdAt:-1})}));
router.patch('/users/:id',async(req,res)=>{
 const user=await User.findByIdAndUpdate(req.params.id,{$set:{isActive:!!req.body.isActive}},{new:true}).select('-password');
 if(!user)return res.status(404).json({message:'User not found'});
 res.json({user});
});
router.get('/jobs',async(req,res)=>res.json({jobs:await Job.find().populate('company','name').sort({createdAt:-1})}));
router.patch('/jobs/:id/status',async(req,res)=>{
 if(!['published','closed','reported'].includes(req.body.status))return res.status(400).json({message:'Invalid status'});
 const job=await Job.findByIdAndUpdate(req.params.id,{$set:{status:req.body.status}},{new:true});
 if(!job)return res.status(404).json({message:'Job not found'});
 res.json({job});
});
export default router;
