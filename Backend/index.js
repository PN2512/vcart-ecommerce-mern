import express from "express";
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDb from "./Config/db.js";
import cookieParser from "cookie-parser";
import authRoutes from "./Routes/authRoutes.js";
import productRoute from "./Routes/productRoute.js";
import orderRoute from "./Routes/OrderRoute.js";
import cors from "cors";
import userRouter from "./Routes/userRoutes.js";
import adminRoutes from "./Routes/adminRoutes.js";
import contactRoute from "./Routes/contactRoute.js";

const port = process.env.PORT || 8000;
const app = express();

app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://vcart-ecommerce-app.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(async (_req, _res, next) => {
  await connectDb();
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRouter);
app.use("/api/product", productRoute);
app.use("/api/order", orderRoute);
app.use("/api", adminRoutes);
app.use("/api/contact", contactRoute);

app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "VCart E-Commerce Backend API" });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log("Server listening on port", port);
    connectDb();
  });
}

export default app;
