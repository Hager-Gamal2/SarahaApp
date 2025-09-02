import mongoose from "mongoose";
export const DBConnection = async (req,res,next)=>{
    return await mongoose.connect('mongodb://127.0.0.1:27017/app_Saraha')
   
   //test connection
    .then((res)=>console.log('DB Connected Succesfully'))
    .catch((err)=>console.log('Failed DB Connection '))
}