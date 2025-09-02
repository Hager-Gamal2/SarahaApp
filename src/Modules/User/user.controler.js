import { userModel } from "../../../DB/Models/user.model.js";
import bcrypt from 'bcrypt';

export const SignUp = async (req,res,next)=>{
    try{
        const {userName,email,password,gender} = req.body;
        const IsUserExist = await userModel.findOne({email})
        if(IsUserExist){
            return res.json({message:"email is already exist",IsUserExist})
        }
        const hashPassword = bcrypt.hashSync(password,10);
        const addUser = await userModel.create({userName,email,password:hashPassword,gender});
        res.json({message:"user added successfully",addUser})
    }catch(err){
        res.json({message:"user can not be added",err})
    }
}
export const SingIn = async (req,res,next)=>{
    try{
        const {email,password} = req.body;
        const user = await userModel.findOne({email});
        const isPasswordCorrect = bcrypt.compareSync(password,user.password);
        if(!user || !isPasswordCorrect){
            res.json({message:"email or password is not exist",user})
        }
        // const isPasswordCorrect = bcrypt.compareSync(password,user.password);
        // if(!isPasswordCorrect){
        //     res.json({message:"password is not exist",user})

        // }
        res.json({message:"SignIn Is Done",user})

    }catch(err){
        res.json({message:"email or password not correct",err})

    }
}

//get

export const getUser = async(req,res,next) =>{
    try{
        const{email} = req.body;
        const user = await userModel.findOne({email});
        res.json({message:"user Data ",user})
    }catch(err){
        res.json({message:"user Data faild",err})
    }
}
//update

export const updateDOUser = async(req,res,next)=>{
    try{
        const{_id} = req.query;
        const{userName} = req.body;
        const userApdate = await userModel.findByIdAndUpdate({_id},{userName});
        res.json({message:"Updated Data Of User",userApdate})
    }catch(err){
        res.json({message:"faild Update Data Of User",err})

    }
}