import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import { uploadsDirectory } from "./middleware/upload.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";

import cookieParser from "cookie-parser";

const app=express();
app.use(cors({
    origin: 'http://localhost:5173', credentials: true // Replace with your frontend URL
  }));
// read json data from request body 
app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static(uploadsDirectory));

//add security header
app.use(helmet())

app.use("/api/students", studentRouter);

//simple api route
app.get("/api/student",(req,res)=>{
    res.json
    ({
        "message":"student api routes,respect ++"
    })
    
})

app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})



app.use(errorHandler)


export default app