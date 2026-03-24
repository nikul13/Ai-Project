import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateProfile = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile_no: "",
    flat_no: "",
    block: "",
    family_members: "",
    vehicle_no: "",
    emergency_contact: "",
    address: "",
  });

  const userId = localStorage.getItem("userId");

  // Load user data
  useEffect(() => {

    const fetchUser = async () => {
      try {

        const res = await axios.get(
          `http://localhost:3000/user/profile/${userId}`
        );

        setFormData(res.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchUser();

  }, [userId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.put(
        `http://localhost:3000/user/update/${userId}`,
        formData
      );

      alert(res.data.message);

    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  return (
    <div className="container mt-4">

      <h3 className="mb-4">⚙️ Update Profile</h3>

      <form onSubmit={handleSubmit}>
        <div className="card p-4 shadow">

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Phone Number</label>
              <input
                type="text"
                className="form-control"
                name="mobile_no"
                value={formData.mobile_no}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Flat Number</label>
              <input
                type="text"
                className="form-control"
                name="flat_no"
                value={formData.flat_no}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Block / Wing</label>
              <input
                type="text"
                className="form-control"
                name="block"
                value={formData.block}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Family Members</label>
              <input
                type="number"
                className="form-control"
                name="family_members"
                value={formData.family_members}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Vehicle Number</label>
              <input
                type="text"
                className="form-control"
                name="vehicle_no"
                value={formData.vehicle_no}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Emergency Contact</label>
              <input
                type="text"
                className="form-control"
                name="emergency_contact"
                value={formData.emergency_contact}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-3">
              <label>Address</label>
              <textarea
                className="form-control"
                rows="3"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

          </div>

          <button className="btn btn-primary w-100" type="submit">
            Update Profile
          </button>

        </div>
      </form>

    </div>
  );
};

export default UpdateProfile;