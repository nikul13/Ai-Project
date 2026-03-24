import { Routes, Route } from "react-router-dom";
import Signup from "./Components/Signup/Signup";
import Signin from "./Components/Signin/Signin";
import Home from "./Components/Home/Home";
import AdminHome from "./Components/Admin/AdminHome";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Signin />} />
      <Route path="/home" element={<Home />}/>
      <Route path="/admin" element={<AdminHome />} />
    </Routes>
  );
}

export default App;