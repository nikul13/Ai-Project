import OpenAI from "openai";
import Complaint from "../Models/ComplaintModel.js";
import Maintenance from "../Models/MaintenanceModel.js";
import User from "../Models/UserModels.js";
import dotenv from "dotenv";
import Groq from "groq-sdk";
dotenv.config();
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const aiChat = async (req, res) => {
  const { message, userId } = req.body;

  const text = message.toLowerCase();

  try {
    const user = await User.findById(userId);

    if (
      text.includes("maintenance") ||
      text.includes("maintain") ||
      text.includes("maint")
    ) {
      const maintenance = await Maintenance.find({
        flat_no: user.flat_no,
      });

      if (maintenance.length === 0) {
        return res.json({
          message: "No maintenance record found",
        });
      }

      const data = maintenance
        .map(
          (m) => `
Month: ${m.month}
Amount: ₹${m.amount}
Status: ${m.status}
`,
        )
        .join("\n");
      return res.json({
        message: `
Maintenance Details for Flat ${user.flat_no}
${data}
`,
      });
    }

    if (
      text.includes("complaint") ||
      text.includes("complaints") ||
      text.includes("complain")
    ) {
      const complaints = await Complaint.find({ userId });

      if (complaints.length === 0) {
        return res.json({
          message: "You have no complaints",
        });
      }

      const data = complaints
        .map((c) => `${c.complaint} - ${c.status}`)
        .join("\n");

      return res.json({
        message: data,
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
You are a Society Complaint AI.

Classify complaint category.

Categories:
Plumbing
Electrical
Cleaning
Security
Parking
General

Return JSON format:

{
 "category":"",
 "priority":"",
 "response":"Complaint Registered Successfully"
}
`,
        },

        {
          role: "user",
          content: message,
        },
      ],
    });

    const aiText = completion.choices[0].message.content;

    const cleaned = aiText.replace(/```json|```/g, "").trim();

    const result = JSON.parse(cleaned);

    const duplicate = await Complaint.findOne({
      complaint: { $regex: message, $options: "i" },
    });

    if (duplicate) {
      return res.json({
        message: "Similar complaint already registered",
        category: duplicate.category,
        priority: duplicate.priority,
      });
    }

    const newComplaint = await Complaint.create({
      userId,
      complaint: message,
      category: result.category,
      priority: result.priority,
    });

    res.json({
      message: result.response,
      category: newComplaint.category,
      priority: newComplaint.priority,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "AI service error",
    });
  }
};
