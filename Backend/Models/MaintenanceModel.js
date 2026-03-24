import mongoose from "mongoose";

const MaintenanceSchema = new mongoose.Schema({

  userId: String,
  flat_no: String,
  month: String,
  amount: Number,

  status:{
    type:String,
    default:"Pending"
  },

  payment_date:String

},{timestamps:true});

export default mongoose.model("Maintenance",MaintenanceSchema);