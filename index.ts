import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import router from "./routes/authRoutes";
import productRouter from "./routes/productRoutes";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || "");
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

connectDB();

app.use("/api/auth", router);
app.use("/api/products", productRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("TS Server is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
