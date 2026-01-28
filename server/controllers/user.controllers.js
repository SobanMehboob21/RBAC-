// controllers/manager.controllers.js
import ManagerData from "../models/managerdata.models.js";

export const getAllRequests = async (req, res) => {
  try {
    // Fetches all submitted application data
    const applications = await ManagerData.find(); 
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve data", error: error.message });
  }
};
