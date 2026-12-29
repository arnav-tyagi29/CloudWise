import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to CloudWise API",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    application: "CloudWise",
    timestamp: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CloudWise server running on port ${PORT}`);
});
