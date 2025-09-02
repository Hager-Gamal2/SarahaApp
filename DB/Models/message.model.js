
//delete
import mongoose, { Schema } from "mongoose";

export const messageSchema = new Schema({
    content:{
        type:String,
        required:true,
        lowercase:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    }
});

export const messageModel = mongoose.model('message',messageSchema);