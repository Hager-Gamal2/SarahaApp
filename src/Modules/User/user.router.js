import { Router } from "express";
import * as US from './user.controler.js';
export const UserRouter = Router();
UserRouter.post('/signUp',US.SignUp);
UserRouter.post('/signIn',US.SingIn);
UserRouter.get('/getUser',US.getUser);
UserRouter.patch('/update',US.updateDOUser);