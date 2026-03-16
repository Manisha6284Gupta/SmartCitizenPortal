import mongoose from "mongoose";


const complaintSchema = new mongoose.Schema({

  title: String,

  description: String,

  location: String,

  image: String,

  citizenId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  

  departmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department"
  },

  status: {
    type: String,
    enum: ["pending", "assigned", "in_progress", "resolved"],
    default: "pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

const Complaint = mongoose.models.Complaint || mongoose.model("Complaint", complaintSchema);


export default Complaint;

// export default mongoose.model("Complaint", complaintSchema);