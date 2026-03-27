


// // import React, { useState, useEffect } from "react";
// // import { useParams } from "react-router-dom";
// // import axios from "axios";

// // import Sidebar from "./Sidebar";
// // import TopNavbar from "./TopNavbar";

// // function UpdateComplaintStatus() {
// //   const { id } = useParams();
// //   const [complaint, setComplaint] = useState(null);
// //   const [status, setStatus] = useState("");
// //   const [reason, setReason] = useState("");
// //   const [photo, setPhoto] = useState(null);

// //   useEffect(() => {
// //     const fetchComplaint = async () => {
// //       try {
// //         const res = await axios.get(`http://localhost:3000/api/complaints/${id}`, {
// //           withCredentials: true,
// //         });
// //         setComplaint(res.data);
// //         setStatus(res.data.status);
// //       } catch (err) {
// //         console.error("Error fetching complaint:", err);
// //       }
// //     };
// //     fetchComplaint();
// //   }, [id]);

// //   const handleUpdate = async () => {
// //     if (status === "pending" && !reason) {
// //       alert("Please provide a reason for pending status");
// //       return;
// //     }
// //     try {
// //       const formData = new FormData();
// //       formData.append("status", status);
// //       formData.append("reason", reason);
// //       if (photo) formData.append("file", photo);

// //       await axios.put(
// //         `http://localhost:3000/api/complaints/update-status/${id}`,
// //         formData,
// //         {
// //           withCredentials: true,
// //           // headers: { "Content-Type": "multipart/form-data" },
// //         }
// //       );

// //       alert("Status updated successfully!");
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to update status");
// //     }
// //   };

// //   if (!complaint)
// //     return <p className="p-6 text-gray-200">Loading complaint details...</p>;

// //   return (
// //     <div className="flex min-h-screen">

// //       {/* Sidebar */}
// //       <Sidebar />

// //       {/* Main Content */}
// //       <div className="flex-1 relative">
// //         <TopNavbar/>

// //         {/* Background Image */}
// //         <div
// //           className="absolute inset-0 z-0"
// //           style={{
// //             backgroundImage: "url('/dashboard-bg.png')",
// //             backgroundSize: "cover",
// //             backgroundPosition: "center",
// //             filter: "brightness(0.25)",
// //           }}
// //         />

// //         {/* Page Content */}
// //         <main className="relative z-10 p-13 flex justify-center items-start">

// //           {/* Update Card */}
// //           <div className="bg-white rounded-lg shadow-lg p-3 w-full max-w-md space-y-4">

// //             <h2 className="text-xl font-bold text-center">Update Complaint Status</h2>
// //             <p className="text-gray-600 text-sm text-center">
// //               Change status or provide a reason if pending
// //             </p>

// //             {/* Complaint Info */}
// //             <div className="space-y-2 text-gray-700">
// //               <p><strong>Title:</strong> {complaint.title}</p>
// //               <p><strong>Description:</strong> {complaint.description || "N/A"}</p>
// //               <p><strong>Location:</strong> {complaint.location || "N/A"}</p>
// //               <p><strong>Date:</strong> {new Date(complaint.createdAt).toLocaleDateString("en-IN")}</p>
// //               <p><strong>Citizen:</strong> {complaint.citizenId?.name || "Citizen"}</p>
// //               <p>
// //                  <strong>Image:</strong>
// //                    <img
// //                      src={`http://localhost:3000/uploads/${complaint.image}`}
// //                      alt="complaint"
// //                      className="w-full h-90 object-cover rounded-lg mt-2 border border-gray-200"
// //                    />
// //               </p>
// //             </div>

// //             {/* Status Selection */}
// //             <div className="mt-2">
// //               <label className="block font-semibold mb-1">Status:</label>
// //               <select
// //                 value={status}
// //                 onChange={(e) => setStatus(e.target.value)}
// //                 className="border border-gray-300 rounded p-2 w-full focus:ring-2 focus:ring-blue-500"
// //               >
// //                 <option value="pending">Pending</option>
// //                 <option value="in_progress">In Progress</option>
// //                 <option value="resolved">Resolved</option>
// //               </select>
// //             </div>

// //             {/* Reason & Photo if Pending */}
// //             {status === "pending" && (
// //               <div className="mt-2 space-y-2">
// //                 <input
// //                   type="text"
// //                   placeholder="Reason for pending"
// //                   value={reason}
// //                   onChange={(e) => setReason(e.target.value)}
// //                   className="border border-gray-300 rounded p-2 w-full focus:ring-2 focus:ring-yellow-400"
// //                 />
// //                 <input
// //                   type="file"
// //                   accept="image/*"
// //                   onChange={(e) => setPhoto(e.target.files[0])}
// //                   className="border border-gray-300 rounded p-2 w-full"
// //                 />
// //               </div>
// //             )}

// //             <button
// //               onClick={handleUpdate}
// //               className="mt-4 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-lg shadow hover:from-blue-600 hover:to-indigo-700 transition duration-200"
// //             >
// //               Save
// //             </button>

// //           </div>

// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// // export default UpdateComplaintStatus;



// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import Sidebar from "./Sidebar";
// import TopNavbar from "./TopNavbar";

// function UpdateComplaintStatus() {
//   const { id } = useParams();

//   const [complaint, setComplaint] = useState(null);
//   const [status, setStatus] = useState("");
//   const [reason, setReason] = useState("");
//   const [photo, setPhoto] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Fetch complaint
//   useEffect(() => {
//     const fetchComplaint = async () => {
//       try {
//         const res = await axios.get(
//           `http://localhost:3000/api/complaints/${id}`,
//           { withCredentials: true }
//         );
//         setComplaint(res.data);
//         setStatus(res.data.status);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchComplaint();
//   }, [id]);

//   // 🔵 Update Status
//   const handleUpdate = async () => {
//     if (status === "pending" && !reason) {
//       alert("Reason required for pending");
//       return;
//     }

//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("status", status);
//       formData.append("reason", reason);
//       if (photo) formData.append("file", photo);

//       await axios.put(
//         `http://localhost:3000/api/complaints/update-status/${id}`,
//         formData,
//         { withCredentials: true }
//       );

//       alert("✅ Status updated!");
//       setReason("");
//       setPhoto(null);
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to update");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔴 Send Back
//   const handleSendBack = async () => {
//     // if (!reason) {
//     //   alert("Please provide reason to send back");
//     //   return;
//     // }

//     setLoading(true);

//     try {
//       await axios.put(
//         `http://localhost:3000/api/complaints/update-status/${id}`,
//         {
//           status: "send_back",
//           reason: reason,
//         },
//         { withCredentials: true }
//       );

//       alert("📤 Sent back to control room!");
//       setStatus("send_back");
//       setReason("");
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to send back");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!complaint)
//     return <p className="p-6 text-gray-500">Loading complaint...</p>;

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />

//       <div className="flex-1">
//         <TopNavbar />

//         <main className="p-6 flex justify-center">
//           <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg space-y-5">

//             {/* Title */}
//             <h2 className="text-xl font-bold text-center text-gray-800">
//               Update Complaint Status
//             </h2>

//             {/* Complaint Info */}
//             <div className="space-y-2 text-sm text-gray-700">
//               <p><strong>Title:</strong> {complaint.title}</p>
//               <p><strong>Description:</strong> {complaint.description || "N/A"}</p>
//               <p><strong>Location:</strong> {complaint.location}</p>
//               <p><strong>Date:</strong> {new Date(complaint.createdAt).toLocaleDateString("en-IN")}</p>

//               {complaint.image && (
//                 <img
//                   src={`http://localhost:3000/uploads/${complaint.image}`}
//                   alt="complaint"
//                   className="w-full h-52 object-cover rounded-lg border"
//                 />
//               )}
//             </div>

//             {/* Status Dropdown */}
//             <div>
//               <label className="font-semibold">Status</label>
//               <select
//                 value={status}
//                 onChange={(e) => {
//                   setStatus(e.target.value);
//                   setReason(""); // reset reason when status changes
//                 }}
//                 className="w-full border p-2 rounded-lg mt-1"
//               >
//                 <option value="pending">Pending</option>
//                 <option value="in_progress">In Progress</option>
//                 <option value="resolved">Resolved</option>
//               </select>
//             </div>

//             {/* Reason (for Pending / Send Back) */}
//             {(status === "pending") && (
//               <div>
//                 <label className="font-semibold">Reason</label>
//                 <input
//                   type="text"
//                   placeholder="Enter reason..."
//                   value={reason}
//                   onChange={(e) => setReason(e.target.value)}
//                   className="w-full border p-2 rounded-lg mt-1"
//                 />
//               </div>
//             )}

//             {/* Upload Proof (only for resolved) */}
//             {status === "resolved" && (
//               <div>
//                 <label className="font-semibold">Upload Proof</label>
//                 <input
//                   type="file"
//                   onChange={(e) => setPhoto(e.target.files[0])}
//                   className="w-full border p-2 rounded-lg mt-1"
//                 />
//               </div>
//             )}

//             {/* Buttons */}
//             <div className="flex gap-2">

//               {/* Save */}
//               <button
//                 onClick={handleUpdate}
//                 disabled={loading}
//                 className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//               >
//                 {loading ? "Saving..." : "Save"}
//               </button>

//               {/* Send Back */}
//               <button
//                 onClick={handleSendBack}
//                 disabled={loading}
//                 className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 disabled:opacity-50"
//               >
//                 Send Back
//               </button>

//             </div>

//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

// export default UpdateComplaintStatus;











import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

function UpdateComplaintStatus() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState("");
  const [reason, setReason] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch complaint
  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/complaints/${id}`, {
          withCredentials: true
        });
        setComplaint(res.data);
        setStatus(res.data.status);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          alert("Complaint not found.");
        } else {
          alert("Failed to load complaint.");
        }
        console.error(err);
      }
    };
    fetchComplaint();
  }, [id]);

  // Update complaint status
  const handleUpdate = async () => {
    if (status === "pending" && !reason) {
      alert("Reason required for pending status.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("status", status);
      formData.append("reason", reason);
      if (photo) formData.append("file", photo);

      const response = await axios.put(
        `http://localhost:3000/api/complaints/update-status/${id}`,
        formData,
        { withCredentials: true }
      );

      alert("Status updated successfully!");
      setReason("");
      setPhoto(null);
      setStatus(response.data.status); // Update status based on response
    } catch (err) {
      console.error(err);
      alert("Failed to update status.");
    } finally {
      setLoading(false);
    }
  };

  // Send complaint back
  const handleSendBack = async () => {
    setLoading(true);

    try {
      await axios.put(
        `http://localhost:3000/api/complaints/update-status/${id}`,
        {
          status: "send_back",
          reason: reason
        },
        { withCredentials: true }
      );

      alert("Complaint sent back to control room!");
      setStatus("send_back");
      setReason("");
    } catch (err) {
      console.error(err);
      alert("Failed to send back.");
    } finally {
      setLoading(false);
    }
  };

  if (!complaint) return <p className="p-6 text-gray-500">Loading complaint...</p>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1">
        <TopNavbar />
        <main className="p-6 flex justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg space-y-5">
            <h2 className="text-xl font-bold text-center text-gray-800">
              Update Complaint Status
            </h2>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Title:</strong> {complaint.title}</p>
              <p><strong>Description:</strong> {complaint.description || "N/A"}</p>
              <p><strong>Location:</strong> {complaint.location}</p>
              <p><strong>Date:</strong> {new Date(complaint.createdAt).toLocaleDateString("en-IN")}</p>
              {complaint.image && (
                <img
                  src={`http://localhost:3000/uploads/${complaint.image}`}
                  alt="complaint"
                  className="w-full h-52 object-cover rounded-lg border"
                />
              )}
            </div>

            <div>
              <label className="font-semibold">Status</label>
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setReason(""); // reset reason when status changes
                }}
                className="w-full border p-2 rounded-lg mt-1"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            {(status === "pending" || status === "send_back") && (
              <div>
                <label className="font-semibold">Reason</label>
                <input
                  type="text"
                  placeholder="Enter reason..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full border p-2 rounded-lg mt-1"
                />
              </div>
            )}

            {status === "resolved" && (
              <div>
                <label className="font-semibold">Upload Proof</label>
                <input
                  type="file"
                  onChange={(e) => setPhoto(e.target.files[0])}
                  className="w-full border p-2 rounded-lg mt-1"
                />
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save"}
              </button>

              <button
                onClick={handleSendBack}
                disabled={loading}
                className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 disabled:opacity-50"
              >
                Send Back
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default UpdateComplaintStatus;