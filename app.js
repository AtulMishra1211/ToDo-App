import express from "express";
import userRouter from "./routes/users.js"
import taskRouter from "./routes/task.js"
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./middlewares/error.js";
import cors from "cors";


export const app = express();

config({
    path:"./data/config.env"
})

const router = express.Router(); // with this we can perform all methods in router also....router.get()..router.post()

//using middleware
app.use(express.json());   //make sure this is on top of the router 
app.use(cookieParser());
app.use(cors(
    {
        origin: [process.env.FRONTEND_URL],
        methods: ["GET","POST","PUT","DELETE"],
        credentials:true,
    }
));
// Using routes
app.use("/api/v1/users", userRouter);   // I saw that all the routes were starting from "/users" so I am making it a custom prefix
app.use("/api/v1/task", taskRouter);

app.get("/", (req,res)=>{
    res.send("ABD")

})



//error handling through express middleware. (at last)
app.use(errorMiddleware);

