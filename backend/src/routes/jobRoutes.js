import { Router } from 'express';
import Job from '../models/Job.js';
import Company from '../models/Company.js';
import { protect, allow } from '../middleware/auth.js';
const router=Router();
router.get('/',async(req,res)=>{
 const {q,type,location,workMode,skill}=req.query;
 const filter={status:'published'};
 if(type)filter.type=type;
 if(location)filter.location={$regex:location,$options:'i'};
 if(workMode)filter.workMode=workMode;
 if(skill)filter.skills={$in:[new RegExp(skill,'i')]};
 if(q)filter.$or=[{title:{$regex:q,$options:'i'}},{description:{$regex:q,$options:'i'}},{skills:{$in:[new RegExp(q,'i')]}}];
 const jobs=await Job.find(filter).populate('company','name website logoUrl').sort({createdAt:-1});
 res.json({jobs});
});
router.get('/mine',protect,allow('employer'),async(req,res)=>{
 const jobs=await Job.find({owner:req.user._id}).populate('company','name').sort({createdAt:-1});res.json({jobs});
});
router.get('/:id',async(req,res)=>{
 const job=await Job.findOne({_id:req.params.id,status:'published'}).populate('company','name description website logoUrl');
 if(!job)return res.status(404).json({message:'Job not found'});
 res.json({job});
});
router.post('/',protect,allow('employer'),async(req,res,next)=>{
 try{
  const company=await Company.findOne({owner:req.user._id});
  if(!company)return res.status(400).json({message:'Create your company profile before posting a job'});
  const {title,description,type,location,workMode,salary,skills,eligibility,deadline}=req.body;
  if(!title||!description||!location)return res.status(400).json({message:'Title, description and location are required'});
  const job=await Job.create({company:company._id,owner:req.user._id,title,description,type,location,workMode,salary,skills:Array.isArray(skills)?skills:String(skills||'').split(',').map(x=>x.trim()).filter(Boolean),eligibility,deadline:deadline||undefined});
  res.status(201).json({job});
 }catch(e){next(e)}
});
router.put('/:id',protect,allow('employer'),async(req,res)=>{
 const job=await Job.findOne({_id:req.params.id,owner:req.user._id});
 if(!job)return res.status(404).json({message:'Job not found'});
 const fields=['title','description','type','location','workMode','salary','eligibility','deadline','status'];
 fields.forEach(k=>{if(req.body[k]!==undefined)job[k]=req.body[k]});
 if(req.body.skills!==undefined)job.skills=Array.isArray(req.body.skills)?req.body.skills:String(req.body.skills).split(',').map(x=>x.trim()).filter(Boolean);
 await job.save();res.json({job});
});
router.delete('/:id',protect,allow('employer'),async(req,res)=>{
 const job=await Job.findOneAndDelete({_id:req.params.id,owner:req.user._id});
 if(!job)return res.status(404).json({message:'Job not found'});
 res.json({message:'Job deleted'});
});
export default router;
