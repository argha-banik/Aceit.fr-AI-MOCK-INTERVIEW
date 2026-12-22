import mongoose from "mongoose";

const transcriptSchema = new mongoose.Schema({
     role : {type:String , require:true},
     messege : {type:String , require:true},
})

const feedbackSchema = new mongoose.Schema({
    name : {type:String , require:true},
    userEmail : {type:String , require:true},
    domain : {type:String , require:true},
    transcript : {type:[transcriptSchema],require:true},
    feedback: {type:String , require : true},
},{timestamps:true})

export const Feedback = mongoose.model("feedback",feedbackSchema);