// user.controller.js
export const userDashboard = (req, res) => {
  res.json({
    message: "Welcome User",
    userId: req.user.id,
  });
};
