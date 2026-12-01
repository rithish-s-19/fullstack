import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";


const app=express();
// read json data from request body 
app.use(express.json());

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