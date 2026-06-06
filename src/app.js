import cookieParser from 'cookie-parser';
import express from 'express';
import authRouter from './routes/auth.route.js';
import errorMiddleware from './middleware/error.middleware.js';
import userModel from './models/auth.model.js';



const app = express();
app.use(express.json());
app.use(cookieParser());


//Health check 
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Routes for user authentication
app.use("/api/auth", authRouter);


app.get("/api/allUsers",async (req,res)=>{

  await userModel.find().then(users=>{
    res.json(users.map(user => user.name));
  }).catch(err=>{
    res.status(500).json({error: "Failed to fetch users"});
  });
})




// global error handling middleware
app.use(errorMiddleware);

export default app;