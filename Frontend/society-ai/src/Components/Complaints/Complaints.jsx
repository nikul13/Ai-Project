import React,{useEffect,useState} from "react";
import axios from "axios";

const Complaints = ()=>{

 const [complaints,setComplaints] = useState([]);

 useEffect(()=>{

 const userId = localStorage.getItem("userId");

 axios.get(`http://localhost:3000/user/complaints/${userId}`)
 .then(res=>setComplaints(res.data));

 },[]);

 return(

 <div className="container mt-4">

 <h3>My Complaints</h3>

 <table className="table">

 <thead>

 <tr>
 <th>ID</th>
 <th>Complaint</th>
 <th>Category</th>
 <th>Status</th>
 </tr>

 </thead>

 <tbody>

 {complaints.map((c,i)=>(
 <tr key={i}>
 <td>{i+1}</td>
 <td>{c.complaint}</td>
 <td>{c.category}</td>
 <td>{c.status}</td>
 </tr>
 ))}

 </tbody>

 </table>

 </div>

 );

}

export default Complaints;