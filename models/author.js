import mongoose from "mongoose";
const schema = mongoose.Schema;


const authorSchema = new schema({
    fullName:{
        type:String,
        require:true
    },
    bio:{
        type:String,
    },
    birthDate:{
        type:Date,
    },
    email:{
        type:String,
        require:true,
        unique:true
    }
},{timestamps:true})

const Author = mongoose.model('author',authorSchema);
 export default Author