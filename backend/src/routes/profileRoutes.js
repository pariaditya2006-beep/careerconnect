import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import CandidateProfile from '../models/CandidateProfile.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
const uploadDir = path.resolve('uploads');
fs.mkdirSync(uploadDir,{recursive:true});
const storage = multer.diskStorage({ destination:(req,file,cb)=>cb(null,uploadDir), filename:(req,file,cb)=>cb(null,`${req.user._id}-${Date.now()}${path.extname(file.originalname).toLowerCase()}`) });
const upload = multer({ storage, limits:{fileSize:5*1024*1024}, fileFilter:(req,file,cb)=>cb(null,file.mimetype==='application/pdf' && path.extname(file.originalname).toLowerCase()==='.pdf') });
router.get('/candidate', protect, allow('candidate'), async(req,res)=>res.json({ profile:await CandidateProfile.findOne({user:req.user._id}) }));
router.put('/candidate', protect, allow('candidate'), async(req,res,next)=>{
 try {
  const fields=['phone','education','experience','portfolio','github','linkedin'];
  const data={}; fields.forEach(k=>{if(req.body[k]!==undefined)data[k]=req.body[k]});
  if(req.body.skills!==undefined)data.skills=Array.isArray(req.body.skills)?req.body.skills:String(req.body.skills).split(',').map(s=>s.trim()).filter(Boolean);
  const profile=await CandidateProfile.findOneAndUpdate({user:req.user._id},{$set:data,$setOnInsert:{user:req.user._id}},{new:true,upsert:true});
  res.json({profile});
 }catch(e){next(e)}
});
router.post('/resume', protect, allow('candidate'), (req,res)=>{
 upload.single('resume')(req,res,async err=>{
  if(err)return res.status(400).json({message:err.message || 'Upload failed'});
  if(!req.file)return res.status(400).json({message:'Please upload a PDF file (maximum 5 MB)'});
  const resumeUrl=`${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  const profile=await CandidateProfile.findOneAndUpdate({user:req.user._id},{$set:{resumeUrl,resumeName:req.file.originalname},$setOnInsert:{user:req.user._id}},{new:true,upsert:true});
  res.json({profile});
 });
});
export default router;
