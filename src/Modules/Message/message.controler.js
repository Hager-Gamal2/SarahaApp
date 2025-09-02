import { messageModel } from "../../../DB/Models/message.model.js";
//add
export const addMessage = async (req,res,next) =>{
    try{
        const{content,userId} = req.body;
        const messages = await messageModel.create({content,userId});
        res.json({message:" success add message",messages})
    }catch(err){
        res.json({message:" faild to add message",err})

    }
}

//get

export const getMessage = async(req,res,next) =>{
    try{
        const{_id} = req.query;
        const messages = await messageModel.findById({_id});
        res.json({message:"user Data ",messages})
    }catch(err){
        res.json({message:"user Data faild",err})
    }
}
//delete

export const delMessage = async(req,res,next)=>{
    try{
        const{_id} = req.query;
       
        const messages = await messageModel.findByIdAndDelete({_id});
        res.json({message:"delete mes success",messages})
    }catch(err){
        res.json({message:"cannot delete mes ",err})

    }
}