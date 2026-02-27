import { Router } from "express";
import { getAccount } from "../controllers/account.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.get("/account", authenticate, getAccount);

export default router;