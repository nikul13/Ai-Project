import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import userRoutes from "./Routes/UserRoutes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const MONGO_URI = "mongodb://127.0.0.1:27017/society";

mongoose.connect(MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err => console.log(err));

app.get("/",(req,res)=>{
  res.send("API running");
})

app.use("/user", userRoutes);

app.listen(port, ()=>{
  console.log(`Server running at ${port}`);
});