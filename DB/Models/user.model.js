import mongoose, { Schema } from "mongoose";

export const userSchema = new Schema({
    userName:{
        type:String,
        required:true,
        lowercase:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    gender:{
        type:String,
        enum:[
            'female',
            'male',
            'not specified'
        ],
        default:'not specified'
    },
    porfile_img:String
});

export const userModel = mongoose.model('user',userSchema);