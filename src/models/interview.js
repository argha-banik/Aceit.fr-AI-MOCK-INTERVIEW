import mongoose from "mongoose";


const interviewSchema = new mongoose.Schema({
    name : {type:String , require:true},
    userEmail : {type:String , require:true},
    experince : {type:String , require:false},
    domain : {type:String , require:true},
    interviewType : {type:String , require:true},
    questions : {type:[String] , require:true},
})

export const Interview = mongoose.model("interview",interviewSchema);