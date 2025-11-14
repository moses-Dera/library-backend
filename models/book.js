import mongoose, { Schema } from "mongoose";
const schema = mongoose.Schema;

const bookSchema = new schema ({
    title:{
        type:String,
        require:true,
    },
    isbn:{
        type:String,
        require:true,
        unique:true
    },
    published_date:{
        type:Date,
        require:true
    },
    author_id:{
        type:mongoose.Types.ObjectId,
        ref:"author"
    }

},{timestamps:true})


const Book = mongoose.model('book', bookSchema)
 export default Book;