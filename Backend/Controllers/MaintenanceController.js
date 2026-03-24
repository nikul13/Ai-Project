import Maintenance from "../Models/MaintenanceModel.js";

export const addMaintenance = async(req,res)=>{

 try{

  const {userId,flat_no,month,amount} = req.body;

  const maintenance = await Maintenance.create({
   userId,
   flat_no,
   month,
   amount
  });

  res.json({
   message:"Maintenance added",
   maintenance
  });

 }catch(err){
  res.status(500).json({message:"Error"});
 }

};

export const getMaintenance = async(req,res)=>{

 const {userId} = req.params;

 const records = await Maintenance.find({userId});

 res.json(records);

};

export const payMaintenance = async(req,res)=>{

 const {id} = req.params;

 const updated = await Maintenance.findByIdAndUpdate(
  id,
  {
   status:"Paid",
   payment_date:new Date()
  },
  {new:true}
 );

 res.json(updated);

};

export const getAllMaintenance = async(req,res)=>{

 const records = await Maintenance.find();

 res.json(records);

};


export const deleteMaintenance = async(req,res)=>{

 const {id} = req.params;

 await Maintenance.findByIdAndDelete(id);

 res.json({message:"Maintenance deleted"});

};