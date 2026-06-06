import { Router } from "express";
import {
  registerController,
} from "../controllers/auth.controller.js";

let authRouter = Router();

/**
 * @description Register a new user
 * @route POST /api/auth/register
 * @access Public
 */
authRouter.post("/register", registerController);


export default authRouter;