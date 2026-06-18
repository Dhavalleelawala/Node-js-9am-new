import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title : { type : String, required : true },
    price : { type : Number, required : true },
    author : { type : String, required : true },
    category : { type : String, required : true },
    description : { type : String, required : true },
})

const Book = mongoose.model('book',bookSchema);

export default Book; 