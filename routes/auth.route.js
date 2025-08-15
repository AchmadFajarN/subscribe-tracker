import { Router } from "express";
import { signIn, signUp, signOut } from '../controller/auth.controller.js';

const authRouter = Router();
// path: '/api/v1/auth'

// Register
authRouter.post('/sign-up', signUp);

// Login
authRouter.post('/sign-in', signIn);

// Logiut
authRouter.post('/sign-out', signOut);

export default authRouter; 