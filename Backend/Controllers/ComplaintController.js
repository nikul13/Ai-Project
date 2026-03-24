import Complaint from "../Models/ComplaintModel.js";

export const addComplaint = async(req,res)=>{

 const {userId, complaint, category} = req.body;

 const newComplaint = await Complaint.create({
  userId,
  complaint,
  category
 });

 res.json({
  message:"Complaint Registered",
  complaint:newComplaint
 });

};
export const getComplaints = async (req, res) => {
  try {
    const { userId } = req.params;

    const complaints = await Complaint.find({ userId });

    res.json(complaints);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching complaints"
    });
  }
};

export const getAllComplaints = async(req,res)=>{

 const complaints = await Complaint.find();

 res.json(complaints);

};


export const updateComplaintStatus = async(req,res)=>{

 const {id} = req.params;
 const {status} = req.body;

 const updated = await Complaint.findByIdAndUpdate(
  id,
  {status},
  {new:true}
 );

 res.json(updated);

};