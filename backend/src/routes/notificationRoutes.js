import { Router } from 'express';
import Notification from '../models/Notification.js';
import { protect } from '../middleware/auth.js';
const router=Router();
router.get('/',protect,async(req,res)=>res.json({notifications:await Notification.find({user:req.user._id}).sort({createdAt:-1}).limit(100)}));
router.patch('/:id/read',protect,async(req,res)=>{
 const notification=await Notification.findOneAndUpdate({_id:req.params.id,user:req.user._id},{$set:{readAt:new Date()}},{new:true});
 if(!notification)return res.status(404).json({message:'Notification not found'});
 res.json({notification});
});
router.patch('/read-all',protect,async(req,res)=>{
 await Notification.updateMany({user:req.user._id,readAt:null},{$set:{readAt:new Date()}});
 res.json({message:'All notifications marked as read'});
});
export default router;
