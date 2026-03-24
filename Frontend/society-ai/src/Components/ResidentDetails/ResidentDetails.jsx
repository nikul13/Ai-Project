import { useEffect, useState } from "react";
import axios from "axios";

const ResidentDetails = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    const id = localStorage.getItem("userId");

    axios
      .get(`http://localhost:3000/user/profile/${id}`)
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="mb-4">🏠 Resident Details</h3>

      <div className="card p-4 shadow">
        <div className="row">

          <div className="col-md-6 mb-2">
            <p><strong>Name:</strong> {user?.name || "Not added"}</p>
          </div>

          <div className="col-md-6 mb-2">
            <p><strong>Email:</strong> {user?.email || "Not added"}</p>
          </div>

          <div className="col-md-6 mb-2">
            <p><strong>Phone:</strong> {user?.mobile_no || "Not added"}</p>
          </div>

          <div className="col-md-6 mb-2">
            <p><strong>Flat Number:</strong> {user?.flat_no || "Not added"}</p>
          </div>

          <div className="col-md-6 mb-2">
            <p><strong>Block / Wing:</strong> {user?.block || "Not added"}</p>
          </div>

          <div className="col-md-6 mb-2">
            <p><strong>Family Members:</strong> {user?.family_members || 0}</p>
          </div>

          <div className="col-md-6 mb-2">
            <p><strong>Vehicle Number:</strong> {user?.vehicle_no || "Not added"}</p>
          </div>

          <div className="col-md-6 mb-2">
            <p><strong>Emergency Contact:</strong> {user?.emergency_contact || "Not added"}</p>
          </div>

          <div className="col-12 mt-2">
            <p><strong>Address:</strong> {user?.address || "Not added"}</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResidentDetails;