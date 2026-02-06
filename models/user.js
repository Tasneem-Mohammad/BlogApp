import {Schema , model} from "mongoose";

const UserSchema = new Schema({
    fullName:{
        type: String,
        required : true,
    },
    email:{
        type: String,
        required:true,
        unique: true,
    },
    password :{
        type: String,
        required : true,
    },
    profileImageURL:{
        type: String,
        default: "/images/default.jpg"
    },
    role:{
        type : String,
        enum: ["USER" , "ADMIN"],
        default: "USER",
    },
}, {timestamps : true});

const user = model('user',UserSchema);

export default user;