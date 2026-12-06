import { Router } from 'express';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import CandidateProfile from '../models/CandidateProfile.js';
import { protect, allow } from '../middleware/auth.js';
import notify from '../utils/notify.js';
const router=Router();
router.post('/:jobId',protect,allow('candidate'),async(req,res)=>{
 const job=await Job.findOne({_id:req.params.jobId,status:'published'});
 if(!job)return res.status(404).json({message:'Job is not available'});
 if(job.deadline && new Date(job.deadline)<new Date())return res.status(400).json({message:'Application deadline has passed'});
 if(await Application.findOne({job:job._id,candidate:req.user._id}))return res.status(409).json({message:'You have already applied for this job'});
 const profile=await CandidateProfile.findOne({user:req.user._id});
 if(!profile?.resumeUrl)return res.status(400).json({message:'Please upload your resume before applying'});
 const application=await Application.create({job:job._id,candidate:req.user._id,resumeSnapshot:profile.resumeUrl,coverLetter:req.body.coverLetter||''});
 await notify(job.owner,`${req.user.name} applied for ${job.title}`);
 res.status(201).json({application});
});
router.get('/mine',protect,allow('candidate'),async(req,res)=>{
 const applications=await Application.find({candidate:req.user._id}).populate({path:'job',populate:{path:'company',select:'name'}}).sort({createdAt:-1});
 res.json({applications});
});
router.get('/job/:jobId',protect,allow('employer'),async(req,res)=>{
 const job=await Job.findOne({_id:req.params.jobId,owner:req.user._id});
 if(!job)return res.status(404).json({message:'Job not found'});
 const applications=await Application.find({job:job._id}).populate('candidate','name email').sort({createdAt:-1});
 res.json({applications});
});
router.patch('/:id/status',protect,allow('employer'),async(req,res)=>{
 const application=await Application.findById(req.params.id).populate('job');
 if(!application || String(application.job.owner)!==String(req.user._id))return res.status(404).json({message:'Application not found'});
 const allowed=['Shortlisted','Interview','Rejected','Hired'];
 if(!allowed.includes(req.body.status))return res.status(400).json({message:'Invalid application status'});
 application.status=req.body.status;
 if(req.body.recruiterNote!==undefined)application.recruiterNote=req.body.recruiterNote;
 await application.save();
 await notify(application.candidate,`Your application for ${application.job.title} is now: ${application.status}`);
 res.json({application});
});
export default router;
