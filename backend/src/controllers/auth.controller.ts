import { Request, Response } from "express";
import { users } from "../models/data";

export const login = (req: Request, res: Response) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Fake token generation
  const token = Buffer.from(`${user.id}:${user.username}`).toString("base64");

  res.json({
    message: "Login successful",
    token
  });
};