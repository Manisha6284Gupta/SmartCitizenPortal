import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email:{
    type:String,
  },
  phone:{
    type:String,
  },
  headOfficer:{
    type:String,
  },
  description:{
    type:String,
  },
  status:{
    type:String,
  },
  sla:{
  low:{type:Number, default:5},
  medium:{type:Number, default:3},
  high:{type:Number,default:1}

},
priorityRules:{
  type:Map,
  of:String
}


}


  
);

//  Safe model definition
const Department = mongoose.models.Department || mongoose.model("Department", departmentSchema);

export default Department;