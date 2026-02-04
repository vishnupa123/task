import express from 'express';
import cors from 'cors';
import connectDb from './config/db.js';
import 'dotenv/config'; 
import userRouter from './routes/userRoute.js';
import todoRouter from './routes/todoRouter.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database
await connectDb();

// Routes
// route for login and rgister
app.use('/api/user', userRouter); 

app.use('/api/todo',todoRouter)








app.get('/', (req, res) => {
  res.json({ success: true, message: 'Server is running...' });
});

const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});