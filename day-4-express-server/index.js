import express from "express";
import db from "./configs/database.js"
import Student from "./models/studentModel.js";
const port = 8081;

const app = express();

app.use(express.urlencoded())

app.get('/student',(req,res)=>{

})

app.post('/student',async(req,res)=>{
    try {
        const data = await Student.create(req.body);
        return res.json({message : "Data created.", data : data})
    } catch (error) {
        console.log(error.message);
        return res.json({message:error.message});        
    }    
})

app.listen(port,(err)=>{
    if(!err){
        console.log("server start");
        console.log(`http://localhost:${port}`);
    }
});