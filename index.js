import express from "express";
import cors from"cors";
import mangoConnection from "./Db.js";
import expenseRouter from './routes/expenseRoutes.js'
const app=express();

//midleware
app.use(express.json())
app.use(cors())
mangoConnection();

app.get('/test',(req,res)=>{
    res.send("Hi iam backend")
})
// app.post("/api/expense" ,require('./routes/expenseRoutes.js'))
const Port=7000;

app.use('/expense',expenseRouter);

app.listen(Port,()=>{
    console.log("backend is running on port"+Port)
})