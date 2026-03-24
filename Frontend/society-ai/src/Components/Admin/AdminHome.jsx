import React, { useState, useEffect } from "react";
import "./AdminHome.css";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AdminHome = () => {
  const [page, setPage] = useState("dashboard");

  const [residents, setResidents] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [maintenance, setMaintenance] = useState([]);

  const [selectedUser, setSelectedUser] = useState("");
  const [month, setMonth] = useState("");
  const [amount, setAmount] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const complaintsPerPage = 5;

  const indexOfLast = currentPage * complaintsPerPage;
  const indexOfFirst = indexOfLast - complaintsPerPage;
  const currentComplaints = complaints.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(complaints.length / complaintsPerPage);

  useEffect(() => {
    axios
      .get("http://localhost:3000/user/admin/residents")
      .then((res) => setResidents(res.data));

    axios
      .get("http://localhost:3000/user/admin/complaints")
      .then((res) => setComplaints(res.data));

    axios
      .get("http://localhost:3000/user/admin/maintenance")
      .then((res) => setMaintenance(res.data));
  }, []);

  /* -------------------- RESIDENT ACTIONS -------------------- */

  const deleteResident = async (id) => {
    if (!window.confirm("Delete this resident?")) return;

    await axios.delete(
      `http://localhost:3000/user/admin/delete-resident/${id}`,
    );

    setResidents(residents.filter((r) => r._id !== id));
  };

  const updateResident = async (id) => {
    const newFlat = prompt("Enter new flat number");

    if (!newFlat) return;

    await axios.put(`http://localhost:3000/user/admin/update-resident/${id}`, {
      flat_no: newFlat,
    });

    setResidents(
      residents.map((r) => (r._id === id ? { ...r, flat_no: newFlat } : r)),
    );
  };

  /* -------------------- COMPLAINT ACTIONS -------------------- */

  const updateComplaintStatus = async (id, status) => {
    await axios.put(`http://localhost:3000/user/admin/update-complaint/${id}`, {
      status,
    });

    setComplaints(complaints.map((c) => (c._id === id ? { ...c, status } : c)));
  };

  /* -------------------- MAINTENANCE ACTIONS -------------------- */

  const addMaintenance = async () => {
    if (!selectedUser || !month || !amount) {
      alert("Fill all fields");
      return;
    }

    const user = residents.find((r) => r._id === selectedUser);

    const res = await axios.post("http://localhost:3000/user/add-maintenance", {
      userId: user._id,
      flat_no: user.flat_no,
      month,
      amount,
    });

    setMaintenance([...maintenance, res.data.maintenance]);

    setSelectedUser("");
    setMonth("");
    setAmount("");
  };

  const markPaid = async (id) => {
    await axios.put(`http://localhost:3000/user/pay-maintenance/${id}`);

    setMaintenance(
      maintenance.map((m) => (m._id === id ? { ...m, status: "Paid" } : m)),
    );
  };

  const deleteMaintenance = async (id) => {
    if (!window.confirm("Delete maintenance bill?")) return;

    await axios.delete(
      `http://localhost:3000/user/admin/delete-maintenance/${id}`,
    );

    setMaintenance(maintenance.filter((m) => m._id !== id));
  };

  /* -------------------- CHART DATA -------------------- */

  const data = [
    { month: "Jan", maintenance: 25000 },
    { month: "Feb", maintenance: 30000 },
    { month: "Mar", maintenance: 45000 },
    { month: "Apr", maintenance: 38000 },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="main-container">
      {/* Sidebar */}

      <div className="sidebar">
        <div className="profile">
          <div className="avatar">👨‍💼</div>
          <h6>Admin Panel</h6>
          <small>Society Manager</small>
        </div>

        <ul className="menu">
          <li onClick={() => setPage("dashboard")}>📊 Dashboard</li>
          <li onClick={() => setPage("residents")}>👥 Residents</li>
          <li onClick={() => setPage("complaints")}>📝 Complaints</li>
          <li onClick={() => setPage("maintenance")}>💳 Maintenance</li>
        </ul>

        <div className="logout-container">
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="chat-wrapper">
        {/* DASHBOARD */}

        {page === "dashboard" && (
          <div className="container mt-4">
            <h3 className="mb-4">📊 Society Dashboard</h3>

            <div className="row mb-4">
              <div className="col-md-3">
                <div className="card p-3 shadow">
                  <h6>Total Residents</h6>
                  <h2>{residents.length}</h2>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card p-3 shadow">
                  <h6>Total Complaints</h6>
                  <h2>{complaints.length}</h2>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card p-3 shadow">
                  <h6>Pending Maintenance</h6>
                  <h2>
                    {maintenance.filter((m) => m.status === "Pending").length}
                  </h2>
                </div>
              </div>
            </div>

            <div className="card shadow p-4">
              <h5 className="mb-3">Maintenance Collection</h5>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="maintenance" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* RESIDENTS */}

        {page === "residents" && (
          <div className="container mt-4">
            <h3 className="mb-4">👥 Residents List</h3>

            <table className="table table-striped shadow">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Flat</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {residents.map((r) => (
                  <tr key={r._id}>
                    <td>{r.name}</td>
                    <td>{r.flat_no}</td>
                    <td>{r.email}</td>
                    <td>{r.mobile_no}</td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => updateResident(r._id)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteResident(r._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* COMPLAINTS */}

        {page === "complaints" && (
          <div className="container mt-4">
            <h3 className="mb-4">📝 Complaints</h3>

            <table className="table table-bordered shadow">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Complaint</th>
                  <th>Category</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {currentComplaints.map((c, index) => (
                  <tr key={c._id}>
                    <td>{indexOfFirst + index + 1}</td>

                    <td>{c.complaint}</td>

                    <td>{c.category}</td>

                    <td>
                      <select
                        className="form-control"
                        value={c.status}
                        onChange={(e) =>
                          updateComplaintStatus(c._id, e.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* PAGINATION */}
            <div className="d-flex justify-content-center mt-3">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={`btn me-2 ${
                    currentPage === i + 1
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MAINTENANCE */}

        {page === "maintenance" && (
          <div className="container mt-4">
            <h3 className="mb-4">💳 Maintenance Records</h3>

            {/* ADD BILL CARD */}
            <div className="card shadow p-4 mb-4">
              <h5 className="mb-3">Add Maintenance Bill</h5>

              <div className="row">
                {/* RESIDENT SELECT */}
                <div className="col-md-4">
                  <select
                    className="form-control"
                    value={selectedUser}
                    onChange={(e) => setSelectedUser(e.target.value)}
                  >
                    <option value="">Select Resident</option>

                    {residents.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.flat_no} - {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* MONTH DROPDOWN */}
                <div className="col-md-3">
                  <select
                    className="form-control"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                  >
                    <option value="">Select Month</option>

                    <option value="January">January</option>
                    <option value="February">February</option>
                    <option value="March">March</option>
                    <option value="April">April</option>
                    <option value="May">May</option>
                    <option value="June">June</option>
                    <option value="July">July</option>
                    <option value="August">August</option>
                    <option value="September">September</option>
                    <option value="October">October</option>
                    <option value="November">November</option>
                    <option value="December">December</option>
                  </select>
                </div>

                {/* AMOUNT */}
                <div className="col-md-3">
                  <input
                    type="number"
                    placeholder="Amount"
                    className="form-control"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>

                {/* ADD BUTTON */}
                <div className="col-md-2">
                  <button
                    className="btn btn-primary w-100"
                    onClick={addMaintenance}
                  >
                    Add Bill
                  </button>
                </div>
              </div>
            </div>

            {/* MAINTENANCE TABLE */}
            <table className="table table-striped shadow">
              <thead>
                <tr>
                  <th>Flat</th>
                  <th>Month</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {maintenance.map((m) => (
                  <tr key={m._id}>
                    <td>{m.flat_no}</td>
                    <td>{m.month}</td>
                    <td>₹{m.amount}</td>

                    <td>
                      <span
                        className={`badge ${
                          m.status === "Paid" ? "bg-success" : "bg-danger"
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>

                    <td>
                      {m.status === "Pending" && (
                        <button
                          className="btn btn-success btn-sm me-2"
                          onClick={() => markPaid(m._id)}
                        >
                          Mark Paid
                        </button>
                      )}

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteMaintenance(m._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminHome;
