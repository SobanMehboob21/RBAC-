import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoute from "./routes/auth.routes.js";
import UsersRoute from "./routes/user.routes.js";
import ManagerRoute from './routes/manager.route.js'
import verifyToken from "./middleware/auth.middleware.js";


dotenv.config();

const app = express();
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));

app.use(express.json());

app.use("/api/auth",authRoute)

app.use("/api/user",  UsersRoute)

app.use("/api/request",verifyToken,ManagerRoute)

export default app;