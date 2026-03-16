import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: String,
  headId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ✅ Safe model definition
const Department = mongoose.models.Department || mongoose.model("Department", departmentSchema);

export default Department;