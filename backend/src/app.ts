import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import accountRoutes from "./routes/account.routes";
import transactionRoutes from "./routes/transaction.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", accountRoutes);
app.use("/api", transactionRoutes);

app.get("/api/test", (req, res) => {
  res.json({ message: "API TEST WORKING" });
});

app.get("/", (req, res) => {
  res.send("Smart Banking API Running");
});

export default app;







