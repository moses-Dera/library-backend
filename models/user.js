import mongoose from "mongoose";
const schema = mongoose.Schema

const userSchema = new schema({
    firstName:{
        type: String,
        require: true
    },
    lastName:{
        type: String,
        require: true
    },
    email:{
        type:String,
        require:true,
        unique:true,
    },
    password:{
        type:String,
        require:true,
    },
    role:{
        type:String,
        enum:["admin","librarian","user"],
        default:"user"
    }
},
{timestamps:true});

const User = mongoose.model('user', userSchema);

export default User;