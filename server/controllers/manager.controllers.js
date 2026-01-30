import User from "../models/auth.models.js";
import ManagerData from "../models/managerdata.models.js";

export const sendManagerRequest = async (req, res) => {
  try {
    const { name, objective, message } = req.body;

    if (!name || !objective || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.user || !req.user.id) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No user found in request" });
    }

    await ManagerData.create({
      name,
      objective,
      message,
      applicantId: req.user.id,
    });

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { managerRequest: "pending" },
      { new: true },
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found in database" });
    }

    res.status(200).json({
      message: "Application submitted and user status set to pending",
    });
  } catch (error) {
    console.error("SERVER ERROR:", error);
    res
      .status(500)
      .json({ message: "Error processing request", error: error.message });
  }
};

// manager.controllers.js
export const AcceptReq = async (req, res) => {
  try {
    const { userId } = req.body; // Get ID from front-end request

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId, // Update the applicant, NOT req.user.id
      {
        role: "manager",
        managerRequest: "approved",
      },
      { new: true },
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "Applicant not found" });
    }

    res
      .status(200)
      .json({ message: "User promoted to Manager", user: updatedUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};
