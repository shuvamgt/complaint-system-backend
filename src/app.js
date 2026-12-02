import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
// ===Routers
import authRouter from "./routes/auth.route.js";
import dotenv from 'dotenv';
import complainRouter from "./routes/complain.route.js";
import handleError from "./middlewares/errorHandler.js";
import adminRouter from "./routes/admin.route.js";
import { departmentRouter } from "./routes/department.route.js";
import userRouter from "./routes/user.route.js";
const app = express();
app.use(
  cors(
    {
      origin: "http://localhost:5173", // your frontend
      credentials: true, // MUST be true to receive cookies
    })
);
dotenv.config();
app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRouter);
app.use("/complaint", complainRouter);
app.use("/admin", adminRouter);
app.use("/department", departmentRouter);
app.use("/user", userRouter);
app.use(handleError);

export default app;
