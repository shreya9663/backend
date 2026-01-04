import {createExpense, deleteData, displayData, singleView, updateData} from "../Controller/expenseController.js";
import express from "express";

//instance
const router=express.Router();

//routes
//instance.HttpMethod('path',handler)
router.post('/add',createExpense);
router.get('/View',displayData);
router.get('/singleView/:id',singleView);
router.delete('/deleteData/:id',deleteData);
router.put('/updateData/:id',updateData);


export default router;