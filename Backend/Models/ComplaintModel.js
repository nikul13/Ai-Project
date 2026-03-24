import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema({

 userId:String,
 complaint:String,
 category:String,

 priority:{
  type:String,
  default:"Low"
 },

 status:{
  type:String,
  default:"Pending"
 }

},{timestamps:true});

export default mongoose.model("Complaint",ComplaintSchema);