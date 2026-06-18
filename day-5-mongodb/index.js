import express from "express";
import envConfig from "./configs/envConfig.js";
import db from './configs/database.js'
import bodyParser from "body-parser";
import Student from "./models/studentModel.js";
import validation from "./middlewares/express-validator.middleware.js";
import { validationResult } from "express-validator";
const port = envConfig.PORT || 8081;
const app = express();

app.use(bodyParser.urlencoded());
app.use(bodyParser.json());

app.get('/student', async (req, res) => {
    try {

        const search = req.query.search || '';
        const page = req.query.page || 1;
        const limit = req.query.limit || 5;

        const skip = (page - 1) * limit;

        const total = await Student.countDocuments();

        const data = await Student.find(
            {
                name: { $regex: search, $options: 'i' }
            }
        )
            .skip(skip)
            .limit(limit)

        return res.status(200).json({ success: true, message: "Get All Student", data, page, limit, total });
    } catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
})

// get student by Id
app.get('/student/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await Student.findById(id);
        
        return res.status(200).json(
            {
                success: true,
                message: `user ${data.name} data fetch successfully.`,
                data
            }
        )
    } catch (error) {
        return res.status(400).json(
            {
                success: false,
                message: error.message
            }
        )
    }
})

// create student data
app.post('/student', validation, async (req, res) => {
    try {

        const error = validationResult(req)

        if (error.array().length != 0) {
            return res.json(error.array());
        }

        const data = await Student.create(req.body);
        return res.status(200).json({ success: true, message: "Student data created.", data })
    } catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
})

// delete student data
app.delete('/student/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await Student.findByIdAndDelete(id);
        return res.status(200).json(
            { 
                success: true, 
                message: "Student record Deleted.", 
                userId: data.id 
            }
        );
    } catch (error) {
        return res.status(400).json(
            { 
                success: false, 
                message: error.message
            }
        );
    }
})

// update student 
app.patch('/student/:id',async(req,res)=>{
    try {
        const {id} = req.params;
        const data = await Student.findByIdAndUpdate(id,req.body);
        return res.status(200).json({success : true, message : 'student data updated' , userId: data.id})
    } catch (error) {
        return res.status(400).json({success : false, message : error.message});
    }
})


app.listen(port, (err) => {
    if (!err) {
        console.log("server start.");
        console.log("http://localhost:" + port);
    }
})

