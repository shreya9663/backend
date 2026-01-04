
import  mongoose  from "mongoose";
const {Schema}=mongoose;
const expenseSchema=new Schema(
    {
        title:{
            type:String
        },
        amount:{
            type:Number
        },
        category:{
            type:String
        },
        date:{
            type:Date,default:Date.now
        },
    
        
    }
)
export default mongoose.model("Expense",expenseSchema);