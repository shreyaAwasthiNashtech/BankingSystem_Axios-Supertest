import { Request, Response } from "express";
import { accounts } from "../models/data";

export const transfer = (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid transfer amount" });
  }

  const account = accounts.find((acc) => acc.userId === userId);

  if (!account) {
    return res.status(404).json({ message: "Account not found" });
  }

  if (account.balance < amount) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  account.balance -= amount;

  const transactionResponse = {
    transactionId: Date.now(),
    status: "SUCCESS",
    transferredAmount: amount,
    remainingBalance: account.balance
  };

  res.json(transactionResponse);
};