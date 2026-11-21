import mongoose from "mongoose";

const userScheama = new mongoose.Schema({
    name: {type:String, required:true},
    email: {type:String, required:true},
    password: {type:String, required:true},
},{timestamps:true});

export const User=mongoose.model("user",userScheama)