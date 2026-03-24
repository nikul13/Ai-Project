import express from "express";

import {
 register,
 login,
 getProfile,
 updateProfile,
 getResidents,
 deleteResident,
 updateResident
} from "../Controllers/UserControllers.js";

import {
 addComplaint,
 getComplaints,
 getAllComplaints,
 updateComplaintStatus
} from "../Controllers/ComplaintController.js";

import {
 addMaintenance,
 getMaintenance,
 payMaintenance,
 getAllMaintenance,
 deleteMaintenance
} from "../Controllers/MaintenanceController.js";

import { aiChat } from "../Controllers/AIController.js";

const router = express.Router();

/* USER AUTH */

router.post("/register", register);
router.post("/login", login);


/* USER PROFILE */

router.get("/profile/:id", getProfile);
router.put("/update/:id", updateProfile);


/* USER COMPLAINT */

router.post("/add", addComplaint);
router.get("/complaints/:userId", getComplaints);


/* USER MAINTENANCE */

router.post("/add-maintenance", addMaintenance);
router.get("/maintenance/:userId", getMaintenance);
router.put("/pay-maintenance/:id", payMaintenance);


/* AI CHAT */

router.post("/ai-chat", aiChat);



/* ---------------- ADMIN APIs ---------------- */


/* Residents */

router.get("/admin/residents", getResidents);
router.delete("/admin/delete-resident/:id", deleteResident);
router.put("/admin/update-resident/:id", updateResident);


/* Complaints */

router.get("/admin/complaints", getAllComplaints);
router.put("/admin/update-complaint/:id", updateComplaintStatus);


/* Maintenance */

router.get("/admin/maintenance", getAllMaintenance);
router.delete("/admin/delete-maintenance/:id", deleteMaintenance);


export default router;