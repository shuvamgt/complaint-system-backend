import mongoose, { Schema, model } from "mongoose";
const CommentSchema = new Schema({
    userId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: "User", required: true
    },
    ComplainId:{
          type: mongoose.SchemaTypes.ObjectId,
      ref: "Complain", required: true
    },
    message:{
        type:String,
        required:true
    },
    attachments:{
        required:false
    }
    
}, {timestamps: true});

export const Comment = model("Complain", ComplainSchema);