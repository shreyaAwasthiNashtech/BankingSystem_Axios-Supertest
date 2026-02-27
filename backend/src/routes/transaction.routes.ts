import { Router } from "express";
import { transfer } from "../controllers/transaction.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.post("/transfer", authenticate, transfer);

export default router;