import mongoose from "mongoose";

export const dbConnect = ()=>{
    mongoose.connect(process.env.MONGO_URL, {
    dbName: "API_Backend"
})
.then(()=>console.log("Database Connected"))
.catch((e)=>console.log(e));
}