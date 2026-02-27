import { Request, Response, NextFunction } from "express";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = Buffer.from(token, "base64").toString();
    const userId = decoded.split(":")[0];

    (req as any).userId = Number(userId);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};