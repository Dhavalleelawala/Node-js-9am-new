import express from "express";
import db from './configs/database.js'
import mongoose from "mongoose";
import User from "./models/user.models.js";
import cookieParser from "cookie-parser";

const port = 8081;

const app = express();

app.use(cookieParser());

app.get('/',(req,res)=>{
    return res.json({message : 'server start.'});
})

app.get('/api/user',async(req,res)=>{
    try {
        const data = await User.find({});
        return res.status(200).json(data);
    } catch (error) {
        return res.status(400).json({message: error.message});
    }
})

app.get('/api/user/:id',async(req,res)=>{
    try {
        const {id} = req.params;
        const data = await User.findById(id);
        return res.status(200).json(data);
    } catch (error) {
        return res.status(400).json({message: error.message});
    }
});

app.delete('/api/user/:id',async(req,res)=>{
    try {
        const {id} = req.params;
        const data = await User.findByIdAndDelete(id);
        return res.status(200).json({message : 'user deleted.'});
    } catch (error) {
        return res.status(400).json({message: error.message});
    }
});

app.patch('/api/user/:id',async(req,res)=>{
    try {
        const {id} = req.params;
        const data = await User.findByIdAndUpdate(id,req.body);
        return res.status(200).json({message : 'user updated.', userId : data.id});
    } catch (error) {
        return res.status(400).json({message: error.message});
    }
});

app.post('/api/user/login',async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});

        if(!user) return res.status(400).json({message : "user not exist."});

        if(user.password != password) return res.status(400).json({message : "Password not match."});

        res.cookie('user',user.id);
        return res.status(200).json({message : "Login Success."});

    } catch (error) {
         return res.status(500).json({message: "Something wrong."});
    }
})

app.post('/api/user/register',async(req,res) => {
    try {
        const {name,email,password, confirmPassword} = req.body;

        if(!name || !email || !password || !confirmPassword){
            return res.status(400).json({message : 'Please Enter all Details.'})
        }
        
        const existUser = await User.findOne({email});

        if(existUser){
            return res.status(400).json({message : 'User exist.'})
        }.

        if(password != confirmPassword){
            return res.status(400).json({message : 'Password and confirm Password Not match.'});
        }

        const user = await User.create(req.body);
        return res.status(200).json({message : 'user register successfully.', userId : user.id});

    } catch (error) {
        return res.status(500).json({message: "Something wrong."});
    }
})

// book api
app.get('/api/book',(req,res)=>{
    try {
        
    } catch (error) {
        
    }
})

app.listen(port,(err)=>{
    if(err){
        console.log(err);
        return;
    }

    console.log("server start");    
    
})