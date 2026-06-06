import cookieParser from 'cookie-parser';
import express from 'express';
import authRouter from './routes/auth.route.js';
import errorMiddleware from './middleware/error.middleware.js';



const app = express();
app.use(express.json());
app.use(cookieParser());


//Health check 
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Routes for user authentication
app.use("/api/auth", authRouter);




// global error handling middleware
app.use(errorMiddleware);

export default app;