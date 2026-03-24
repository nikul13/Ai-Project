import React, { useEffect, useState } from "react";
import axios from "axios";

const Maintenance = () => {

  const [records,setRecords] = useState([]);

  useEffect(()=>{

    const userId = localStorage.getItem("userId");

    axios
      .get(`http://localhost:3000/user/maintenance/${userId}`)
      .then(res=>{
        setRecords(res.data);
      })
      .catch(err=>console.log(err));

  },[]);


  const payNow = async(id)=>{

    try{

      await axios.put(`http://localhost:3000/user/pay-maintenance/${id}`);

      setRecords(records.map(r =>
        r._id === id ? {...r,status:"Paid"} : r
      ));

      alert("Payment Successful");

    }catch(err){
      console.log(err);
    }

  };


  return(

    <div className="container mt-4">

      <h3 className="mb-4">💳 Maintenance</h3>

      <table className="table table-striped shadow">

        <thead>
          <tr>
            <th>Month</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

        {records.length === 0 && (
          <tr>
            <td colSpan="4">No Maintenance Records</td>
          </tr>
        )}

        {records.map((m)=>(
          <tr key={m._id}>

            <td>{m.month}</td>

            <td>₹{m.amount}</td>

            <td>
              <span
                className={`badge ${
                  m.status === "Paid"
                  ? "bg-success"
                  : "bg-danger"
                }`}
              >
                {m.status}
              </span>
            </td>

            <td>
              {m.status === "Pending" && (
                <button
                  className="btn btn-success btn-sm"
                  onClick={()=>payNow(m._id)}
                >
                  Pay
                </button>
              )}
            </td>

          </tr>
        ))}

        </tbody>

      </table>

    </div>

  );

};

export default Maintenance;