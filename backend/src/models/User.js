import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        required:true,
        unique: true,

    },
    password :{
        type:String,
        required:true,

    },
    phone:String,
    address:String,
    role:{
        type: String,
        enum:["citizen", "department", "control_room"],
        required: true
    },
    departmentId : {
        type:mongoose.Schema.Types.ObjectId,
        ref: "Department"
    },
    // department : {
    //     type:String,
    //     default:null
    // }
})

export default mongoose.model("User", userSchema);