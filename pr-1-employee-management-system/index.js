import express from "express";
import userRoute from "./routes/user.route.js";

const port = 8081;

const app = express();

app.use('/api/user',userRoute);


app.listen(port,(err)=>{
    if(err){
        console.log(err);
        return;
    }

    console.log("server start on port: "+port);
    console.log("http://localhost:"+port);
})
