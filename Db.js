import mongoose from"mongoose";
const mongo_URL="mongodb+srv://shreyashetty:123@cluster0.svdlymq.mongodb.net/"

const mongoConnection=()=>{
    try {
        const connection=mongoose.connect(mongo_URL);
        console.log("Database Connected")
    } catch (error) {
        //console.log("error is db")
        console.log(error)
        
    }
}

export default mongoConnection;