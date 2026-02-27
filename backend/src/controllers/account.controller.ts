import { Request, Response } from "express";
import { accounts } from "../models/data";

export const getAccount = (req: Request, res: Response) => {
  const userId = (req as any).userId;

  const account = accounts.find((acc) => acc.userId === userId);

  if (!account) {
    return res.status(404).json({ message: "Account not found" });
  }

  res.json(account);
};