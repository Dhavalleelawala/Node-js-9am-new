import mongoose from "mongoose";

const studentSchama = new mongoose.Schema({
    name : { type :String },
    email : {type : String , required : true},
    password : {type : String , required : true}
})

const Student = mongoose.model('Student',studentSchama);

export default Student;