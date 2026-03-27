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
  // priority
  priority:{
    type:String,
    enum:["Low","Medium", "High"]
  },
  // new deadline
  deadline:{
    type:Date
  },

  status: {
    type: String,
    enum: ["pending", "assigned", "in_progress", "resolved", "send_back"],
    default: "pending"
  },
    applicationNumber: {
       type: String, unique: true 
    },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

complaintSchema.pre("save", function (next) {
  if (!this.applicationNumber) {
    const timestamp = Date.now(); // current milliseconds
    const random = Math.floor(Math.random() * 1000); // random number 0-999
    this.applicationNumber = `CMP${timestamp}${random}`; // Example: CMP1679023045123
  }
  next();
});

const Complaint = mongoose.models.Complaint || mongoose.model("Complaint", complaintSchema);


export default Complaint;

// export default mongoose.model("Complaint", complaintSchema);