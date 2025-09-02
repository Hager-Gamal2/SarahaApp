import express from 'express';
import { DBConnection } from './DB/connection.js';
import { UserRouter } from './src/Modules/User/user.router.js';
import { messageRouter } from './src/Modules/Message/message.router.js';
export const app = express();
app.use(express.json());
app.use(UserRouter);
app.use(messageRouter);
DBConnection();
app.listen(3000,()=>{
    console.log('Server is running');
    
})
