import { registerUser,loginUser,logoutUser } from "../controllers/auth.controller.js";
import verifyJWT from "../middleware/auth.middleware.js"
import express from 'express'

const router = express.Router();

router.route('/register').post(registerUser)

router.route('/login').post(loginUser)

router.route('/logout').post(verifyJWT,logoutUser)

export default router;