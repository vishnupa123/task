import express from "express";
import { loginUser, registerUser } from "../controllers/logincontroller.js";

const userRouter = express.Router(); // This must be a NEW variable

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);

export default userRouter;