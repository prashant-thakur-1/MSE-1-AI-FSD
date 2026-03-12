import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());


connectDB();


app.use("/api", productRoutes);


app.get("/", (req, res) => {
  res.send("Store Management API Running 🚀");
});


app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});


const PORT = process.env.PORT || 10000;


app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});