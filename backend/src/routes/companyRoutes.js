import { Router } from 'express';
import Company from '../models/Company.js';
import { protect, allow } from '../middleware/auth.js';
const router=Router();
router.get('/mine',protect,allow('employer'),async(req,res)=>res.json({company:await Company.findOne({owner:req.user._id})}));
router.put('/mine',protect,allow('employer'),async(req,res,next)=>{
 try{
  const {name,description,website,logoUrl,recruiterName}=req.body;
  if(!name)return res.status(400).json({message:'Company name is required'});
  const company=await Company.findOneAndUpdate({owner:req.user._id},{$set:{name,description,website,logoUrl,recruiterName},$setOnInsert:{owner:req.user._id}},{new:true,upsert:true});
  res.json({company});
 }catch(e){next(e)}
});
export default router;
