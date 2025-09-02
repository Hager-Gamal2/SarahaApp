import { Router } from "express";
import * as ME from './message.controler.js';
export const messageRouter = Router();
messageRouter.post('/addMes',ME.addMessage);
messageRouter.get('/getMes',ME.getMessage);
messageRouter.delete('/delMes',ME.delMessage);
// UserRouter.patch('/update',US.updateDOUser);