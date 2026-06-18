import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
        lowercase : true,
        minLength : 3
    },
    email : {
        type : String,
        required : true,
        lowercase : true,
        trim : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
        select : false
    },
    gender : {
        type : String,
    },
    city : {
        type : String,
    }
})

const Student = mongoose.model('Student',studentSchema);

export default Student;