import React, { useState, useEffect } from "react";
import "./Home.css";
import ResidentDetails from "../ResidentDetails/ResidentDetails";
import Complaints from "../Complaints/Complaints";
import Maintenance from "../Maintenance/Maintenance";
import UpdateProfile from "../UpdateProfile/UpdateProfile";
import axios from "axios";

const Home = () => {
  const [page, setPage] = useState("chat");
  const [user, setUser] = useState({});
  useEffect(() => {
    const fetchUser = async () => {
      const id = localStorage.getItem("userId");

      const res = await axios.get(`http://localhost:3000/user/profile/${id}`);

      setUser(res.data);
    };

    fetchUser();
  }, []);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello 👋 I am Smart Society Assistant. How can I help you?",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post("http://localhost:3000/user/ai-chat", {
        message: input,
        userId: localStorage.getItem("userId"),
      });

      const aiMessage = {
        sender: "ai",
        text: `
${res.data.message}
${res.data.category ? `\nCategory: ${res.data.category}` : ""}
${res.data.priority ? `\nPriority: ${res.data.priority}` : ""}
`,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "ai", text: "AI error" }]);
    }

    setInput("");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="main-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="profile">
          <div className="avatar">👤</div>
          <h6>{user.name}</h6>
          <small>{user.flat_no}</small>
        </div>

        <ul className="menu">
          <li onClick={() => setPage("chat")}>💬 AI Assistant</li>
          <li onClick={() => setPage("details")}>🏠 Resident Details</li>
          <li onClick={() => setPage("complaints")}>📝 My Complaints</li>
          <li onClick={() => setPage("maintenance")}>💳 Pay Maintenance</li>
          <li onClick={() => setPage("profile")}>⚙️ Update Profile</li>
        </ul>

        <div className="logout-container">
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Right Side Content */}
      <div className="chat-wrapper">
        {page === "chat" && (
          <div className="chat-card">
            <div className="chat-header">🏢 Smart Society Assistant</div>

            <div className="chat-body">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={
                    msg.sender === "user" ? "message user" : "message ai"
                  }
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="chat-footer">
              <input
                type="text"
                className="form-control"
                placeholder="Ask something like 'Lift not working'"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}
              />

              <button className="btn btn-primary ms-2" onClick={handleSend}>
                Send
              </button>
            </div>
          </div>
        )}

        {page === "details" && <ResidentDetails />}

        {page === "complaints" && <Complaints />}

        {page === "maintenance" && <Maintenance />}

        {page === "profile" && <UpdateProfile />}
      </div>
    </div>
  );
};

export default Home;
