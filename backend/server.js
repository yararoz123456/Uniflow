const express=require("express");
const ErrorHandling = require("./middlwares/ErrorHandling");
const cors=require("cors")
const routerAuth=require("./routes/authRouter")
const app=express();
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173"
}))
app.use("/api/auth",routerAuth)
app.get("/",(req,res)=>{
    res.send("Programmig login successfuly")
})

app.use(ErrorHandling)
const PORT=3000
app.listen(PORT,()=>{
    console.log("Successfuly Programming runnig on port 3000")
})