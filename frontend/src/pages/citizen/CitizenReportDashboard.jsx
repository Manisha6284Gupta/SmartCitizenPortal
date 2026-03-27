



// // import React, { useEffect, useState, useMemo } from "react";
// // import CitizenNavbar from "../../components/common/CitizenNavbar";
// // import { FaCheckCircle, FaClock, FaSpinner, FaClipboardList, FaEdit, FaTrash, FaRedo } from "react-icons/fa";
// // import toast, { Toaster } from "react-hot-toast";
// // import { useNavigate } from "react-router-dom";
// // import { getComplaints, deleteComplaint, reapplyComplaint } from "../../services/complaintService";
// // import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// // import moment from "moment"; // To format date
// // import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// // import L from "leaflet";  // For working with markers

// // function CitizenReportDashboard() {
// //   const [complaints, setComplaints] = useState([]);
// //   const [filter, setFilter] = useState("all");
// //   const [search, setSearch] = useState("");
// //   const [searchAppNo, setSearchAppNo] = useState("");
// //   const [loading, setLoading] = useState(true);
// //   const navigate = useNavigate();

// //   // Fetch complaints data
// //   useEffect(() => {
// //     const fetchComplaints = async () => {
// //       try {
// //         const data = await getComplaints();
// //         setComplaints(data || []);
// //       } catch {
// //         toast.error("Failed to fetch complaints");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchComplaints();
// //   }, []);

// //   // Optimized Filter + Sort
// //   const filteredComplaints = useMemo(() => {
// //     return complaints
// //       .filter((c) => {
// //         const title = c.title?.toLowerCase() || "";
// //         const appNo = c.applicationNumber?.toLowerCase() || "";
// //           //  const appNo = c.?.toLowerCase() || "";


// //         return (
// //           (filter === "all" || c.status === filter) &&
// //           title.includes(search.toLowerCase()) &&
// //           appNo.includes(searchAppNo.toLowerCase())
// //         );
// //       })
// //       .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
// //   }, [complaints, filter, search, searchAppNo]);

// //   // Stats calculation
// //   const stats = useMemo(() => {
// //     const result = { total: complaints.length, pending: 0, inProgress: 0, resolved: 0 };
// //     complaints.forEach((c) => {
// //       if (c.status === "pending") result.pending++;
// //       else if (c.status === "in_progress") result.inProgress++;
// //       else if (c.status === "resolved") result.resolved++;
// //     });
// //     return result;
// //   }, [complaints]);

// //   // Department data for chart
// //   const departmentData = useMemo(() => {
// //     const map = {};
// //     complaints.forEach((c) => {
// //       const dept = c.departmentId?.name || "N/A";
// //       map[dept] = (map[dept] || 0) + 1;
// //     });
// //     return Object.entries(map).map(([name, count]) => ({ name, count }));
// //   }, [complaints]);

// //   // Get status badge
// //   const getStatus = (status) => {
// //     const styles = {
// //       pending: "bg-yellow-100 text-yellow-700",
// //       in_progress: "bg-blue-100 text-blue-700",
// //       resolved: "bg-green-100 text-green-700",
// //     };

// //     const icons = {
// //       pending: <FaClock />,
// //       in_progress: <FaSpinner className="animate-spin" />,
// //       resolved: <FaCheckCircle />,
// //     };

// //     return (
// //       <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${styles[status] || "bg-gray-100"}`}>
// //         {icons[status]} {status.replace("_", " ").toUpperCase()}
// //       </span>
// //     );
// //   };

// //   // Delete complaint
// //   const handleDelete = async (id) => {
// //     if (!window.confirm("Delete this complaint?")) return;
// //     try {
// //       await deleteComplaint(id);
// //       setComplaints((prev) => prev.filter((c) => c._id !== id));
// //       toast.success("Deleted successfully");
// //     } catch (err) {
// //       toast.error(err.response?.data?.message || "Delete failed");
// //     }
// //   };

// //   // Reapply complaint
// //   const handleReapply = async (c) => {
// //     try {
// //       await reapplyComplaint({
// //         title: c.title,
// //         description: c.description,
// //         departmentId: c.departmentId?._id,
// //       });
// //       toast.success("Re-submitted");
// //     } catch {
// //       toast.error("Failed");
// //     }
// //   };

// //   // Loading screen
// //   if (loading) {
// //     return (
// //       <div className="flex flex-col items-center justify-center h-screen">
// //         <FaSpinner className="animate-spin text-4xl text-blue-500" />
// //         <p className="mt-2 text-gray-500">Loading...</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       <CitizenNavbar />
// //       <Toaster position="top-right" />

// //       <div className="p-6 max-w-7xl mx-auto space-y-6">
// //         {/* Stats */}
// //         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// //           {[{ title: "Total", value: stats.total, icon: <FaClipboardList />, color: "bg-gray-100 text-gray-700" },
// //           { title: "Pending", value: stats.pending, icon: <FaClock />, color: "bg-yellow-100 text-yellow-700" },
// //           { title: "In Progress", value: stats.inProgress, icon: <FaSpinner />, color: "bg-blue-100 text-blue-700" },
// //           { title: "Resolved", value: stats.resolved, icon: <FaCheckCircle />, color: "bg-green-100 text-green-700" }].map(
// //             (item, i) => (
// //               <div key={i} className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition flex items-center justify-between">
// //                 <div>
// //                   <p className="text-gray-500 text-sm">{item.title}</p>
// //                   <h2 className="text-2xl font-bold">{item.value}</h2>
// //                 </div>
// //                 <div className={`p-3 rounded-full ${item.color}`}>{item.icon}</div>
// //               </div>
// //             )
// //           )}
// //         </div>

// //         <div className="border-t-4 border-blue-100 pt-4 ease-in-out duration-300">
// //           <h2 className="text-xl font-semibold mb-4 text-gray-800">Department Analytics</h2>

// //           <div className="flex space-x-4">
// //             {/* Left-hand side: Graph */}
// //             <div className="w-1/2">
// //               <ResponsiveContainer width="100%" height={250}>
// //                 <BarChart data={departmentData}>
// //                   <XAxis dataKey="name" stroke="#4A5568" />
// //                   <YAxis allowDecimals={false} stroke="#4A5568" />
// //                   <Tooltip contentStyle={{ backgroundColor: "#f7fafc", borderRadius: "5px", border: "1px solid #e2e8f0" }} />
// //                   <Bar dataKey="count" fill="#3182ce" radius={[10, 10, 0, 0]} barSize={40} />
// //                 </BarChart>
// //               </ResponsiveContainer>
// //             </div>

// //             {/* Right-hand side: Map */}
// //             <div className="w-1/2 h-[250px]">
// //               <MapContainer center={[30.90145310720509, 75.8356173790278]} zoom={13} style={{ height: "100%", width: "100%" }}>
// //                 <TileLayer
// //                   url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
// //                   attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
// //                 />
// //                 {/* Add a marker for each complaint */}
// //                 {complaints.map((complaint) => (
// //                   complaint.location && (
// //                     <Marker key={complaint._id} position={[parseFloat(complaint.location.split(",")[0]), parseFloat(complaint.location.split(",")[1])]}>
// //                       <Popup>
// //                         <span>{complaint.title}</span><br />
// //                         <small>{moment(complaint.createdAt).format("MMM D, YYYY")}</small>
// //                       </Popup>
// //                     </Marker>
// //                   )
// //                 ))}
// //               </MapContainer>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Filter + Table */}
// //         <div className="bg-white rounded-xl shadow">
// //           {/* Filters */}
// //           <div className="p-4 flex flex-wrap gap-3 items-center bg-gray-50 border-b">
// //             <input
// //               placeholder="🔍 Search title..."
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //               className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
// //             />
// //             <input
// //               placeholder="🔢 App No..."
// //               value={searchAppNo}
// //               onChange={(e) => setSearchAppNo(e.target.value)}
// //               className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
// //             />
// //             <select
// //               value={filter}
// //               onChange={(e) => setFilter(e.target.value)}
// //               className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
// //             >
// //               <option value="all">All</option>
// //               <option value="pending">Pending</option>
// //               <option value="in_progress">In Progress</option>
// //               <option value="resolved">Resolved</option>
// //             </select>
// //           </div>

// //           {/* Table */}
// //           <div className="overflow-y-auto max-h-[420px]">
// //             <table className="w-full text-sm">
// //               <thead className="bg-gray-100 sticky top-0">
// //                 <tr>
// //                   <th className="py-2">App No</th>
// //                   <th>Title</th>
// //                   <th>Description</th>
// //                   <th>Date</th>
// //                   <th>Location</th>
// //                   <th>Status</th>
// //                   <th>Image</th>
// //                   <th>Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {filteredComplaints.length === 0 ? (
// //                   <tr>
// //                     <td colSpan="7" className="text-center py-12">
// //                       <FaClipboardList className="text-4xl mx-auto mb-3 text-gray-300" />
// //                       <p className="text-gray-500 text-lg">No complaints yet</p>
// //                       <p className="text-sm text-gray-400">Start by reporting an issue</p>

// //                       <button
// //                         onClick={() => navigate("/report")}
// //                         className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
// //                       >
// //                         + Report Complaint
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   filteredComplaints.map((c) => (
// //                     <tr key={c._id} className="border-t hover:bg-blue-50 transition text-center">
// //                       <td>{c.applicationNumber}</td>
// //                       <td className="font-medium">{c.title}</td>
// //                       <td>{moment(c.createdAt).format("MMM D, YYYY")}</td>
// //                       <td>{getStatus(c.status)}</td>
// //                       <td className="flex justify-center gap-2 py-2">
// //                         <button
// //                           onClick={() => navigate(`/edit-complaint/${c._id}`)}
// //                           className="bg-blue-100 p-2 rounded-full hover:bg-blue-200"
// //                         >
// //                           <FaEdit className="text-blue-600" />
// //                         </button>

// //                         <button
// //                           onClick={() => handleDelete(c._id)}
// //                           className="bg-red-100 p-2 rounded-full hover:bg-red-200"
// //                         >
// //                           <FaTrash className="text-red-600" />
// //                         </button>

// //                         <button
// //                           onClick={() => handleReapply(c)}
// //                           className="bg-green-100 p-2 rounded-full hover:bg-green-200"
// //                         >
// //                           <FaRedo className="text-green-600" />
// //                         </button>
// //                       </td>
// //                     </tr>
// //                   ))
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default CitizenReportDashboard;





// import React, { useEffect, useState, useMemo } from "react";
// import CitizenNavbar from "../../components/common/CitizenNavbar";
// import { FaCheckCircle, FaClock, FaSpinner, FaClipboardList, FaEdit, FaTrash, FaRedo } from "react-icons/fa";
// import toast, { Toaster } from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import { getComplaints, deleteComplaint, reapplyComplaint } from "../../services/complaintService";
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import moment from "moment"; // To format date
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import L from "leaflet";  // For working with markers

// function CitizenReportDashboard() {
//   const [complaints, setComplaints] = useState([]);
//   const [filter, setFilter] = useState("all");
//   const [search, setSearch] = useState("");
//   const [searchAppNo, setSearchAppNo] = useState("");
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // Fetch complaints data
//   useEffect(() => {
//     const fetchComplaints = async () => {
//       try {
//         const data = await getComplaints();
//         setComplaints(data || []);
//       } catch {
//         toast.error("Failed to fetch complaints");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchComplaints();
//   }, []);

//   // Optimized Filter + Sort
//   const filteredComplaints = useMemo(() => {
//     return complaints
//       .filter((c) => {
//         const title = c.title?.toLowerCase() || "";
//         const appNo = c.applicationNumber?.toLowerCase() || "";
//         return (
//           (filter === "all" || c.status === filter) &&
//           title.includes(search.toLowerCase()) &&
//           appNo.includes(searchAppNo.toLowerCase())
//         );
//       })
//       .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
//   }, [complaints, filter, search, searchAppNo]);

//   // Stats calculation
//   const stats = useMemo(() => {
//     const result = { total: complaints.length, pending: 0, inProgress: 0, resolved: 0 };
//     complaints.forEach((c) => {
//       if (c.status === "pending") result.pending++;
//       else if (c.status === "in_progress") result.inProgress++;
//       else if (c.status === "resolved") result.resolved++;
//     });
//     return result;
//   }, [complaints]);

//   // Department data for chart
//   const departmentData = useMemo(() => {
//     const map = {};
//     complaints.forEach((c) => {
//       const dept = c.departmentId?.name || "N/A";
//       map[dept] = (map[dept] || 0) + 1;
//     });
//     return Object.entries(map).map(([name, count]) => ({ name, count }));
//   }, [complaints]);

//   // Get status badge
//   const getStatus = (status) => {
//     const styles = {
//       pending: "bg-yellow-100 text-yellow-700",
//       in_progress: "bg-blue-100 text-blue-700",
//       resolved: "bg-green-100 text-green-700",
//     };

//     const icons = {
//       pending: <FaClock />,
//       in_progress: <FaSpinner className="animate-spin" />,
//       resolved: <FaCheckCircle />,
//     };

//     return (
//       <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${styles[status] || "bg-gray-100"}`}>
//         {icons[status]} {status.replace("_", " ").toUpperCase()}
//       </span>
//     );
//   };

//   // Delete complaint
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this complaint?")) return;
//     try {
//       await deleteComplaint(id);
//       setComplaints((prev) => prev.filter((c) => c._id !== id));
//       toast.success("Deleted successfully");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Delete failed");
//     }
//   };

//   // Reapply complaint
//   const handleReapply = async (c) => {
//     try {
//       await reapplyComplaint({
//         title: c.title,
//         description: c.description,
//         departmentId: c.departmentId?._id,
//       });
//       toast.success("Re-submitted");
//     } catch {
//       toast.error("Failed");
//     }
//   };

//   // Loading screen
//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen">
//         <FaSpinner className="animate-spin text-4xl text-blue-500" />
//         <p className="mt-2 text-gray-500">Loading...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <CitizenNavbar />
//       <Toaster position="top-right" />

//       <div className="p-6 max-w-7xl mx-auto space-y-6">
//         {/* Stats */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {[{ title: "Total", value: stats.total, icon: <FaClipboardList />, color: "bg-gray-100 text-gray-700" },
//           { title: "Pending", value: stats.pending, icon: <FaClock />, color: "bg-yellow-100 text-yellow-700" },
//           { title: "In Progress", value: stats.inProgress, icon: <FaSpinner />, color: "bg-blue-100 text-blue-700" },
//           { title: "Resolved", value: stats.resolved, icon: <FaCheckCircle />, color: "bg-green-100 text-green-700" }].map(
//             (item, i) => (
//               <div key={i} className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition flex items-center justify-between">
//                 <div>
//                   <p className="text-gray-500 text-sm">{item.title}</p>
//                   <h2 className="text-2xl font-bold">{item.value}</h2>
//                 </div>
//                 <div className={`p-3 rounded-full ${item.color}`}>{item.icon}</div>
//               </div>
//             )
//           )}
//         </div>

//         <div className="border-t-4 border-blue-100 pt-4 ease-in-out duration-300">
//           <h2 className="text-xl font-semibold mb-4 text-gray-800">Department Analytics</h2>

//           <div className="flex space-x-4">
//             {/* Left-hand side: Graph */}
//             <div className="w-1/2">
//               <ResponsiveContainer width="100%" height={250}>
//                 <BarChart data={departmentData}>
//                   <XAxis dataKey="name" stroke="#4A5568" />
//                   <YAxis allowDecimals={false} stroke="#4A5568" />
//                   <Tooltip contentStyle={{ backgroundColor: "#f7fafc", borderRadius: "5px", border: "1px solid #e2e8f0" }} />
//                   <Bar dataKey="count" fill="#3182ce" radius={[10, 10, 0, 0]} barSize={40} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>

//             {/* Right-hand side: Map */}
//             <div className="w-1/2 h-[250px]">
//               <MapContainer center={[30.90145310720509, 75.8356173790278]} zoom={13} style={{ height: "100%", width: "100%" }}>
//                 <TileLayer
//                   url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                   attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                 />
//                 {/* Add a marker for each complaint */}
//                 {complaints.map((complaint) => (
//                   complaint.location && (
//                     <Marker key={complaint._id} position={[parseFloat(complaint.location.split(",")[0]), parseFloat(complaint.location.split(",")[1])]}>
//                       <Popup>
//                         <span>{complaint.title}</span><br />
//                         <small>{moment(complaint.createdAt).format("MMM D, YYYY")}</small>
//                       </Popup>
//                     </Marker>
//                   )
//                 ))}
//               </MapContainer>
//             </div>
//           </div>
//         </div>

//         {/* Filter + Table */}
//         <div className="bg-white rounded-xl shadow">
//           {/* Filters */}
//           <div className="p-4 flex flex-wrap gap-3 items-center bg-gray-50 border-b">
//             <input
//               placeholder="🔍 Search title..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             />
//             <input
//               placeholder="🔢 App No..."
//               value={searchAppNo}
//               onChange={(e) => setSearchAppNo(e.target.value)}
//               className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             />
//             <select
//               value={filter}
//               onChange={(e) => setFilter(e.target.value)}
//               className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             >
//               <option value="all">All</option>
//               <option value="pending">Pending</option>
//               <option value="in_progress">In Progress</option>
//               <option value="resolved">Resolved</option>
//             </select>
//           </div>

//           {/* Table */}
//           <div className="overflow-y-auto max-h-[420px]">
//             <table className="w-full text-sm">
//               <thead className="bg-gray-100 sticky top-0">
//                 <tr>
//                   <th className="py-2">App No</th>
//                   <th>Title</th>
//                   <th>Description</th>
//                   <th>Date</th>
//                   <th>Location</th>
//                   <th>Status</th>
//                   <th>Image</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredComplaints.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="text-center py-12">
//                       <FaClipboardList className="text-4xl mx-auto mb-3 text-gray-300" />
//                       <p className="text-gray-500 text-lg">No complaints yet</p>
//                       <p className="text-sm text-gray-400">Start by reporting an issue</p>

//                       <button
//                         onClick={() => navigate("/report")}
//                         className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
//                       >
//                         + Report Complaint
//                       </button>
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredComplaints.map((c) => (
//                     <tr key={c._id} className="border-t hover:bg-blue-50 transition text-center">
//                       <td>{c.applicationNumber}</td>
//                       <td className="font-medium">{c.title}</td>
//                       <td>{moment(c.createdAt).format("MMM D, YYYY")}</td>
//                       <td>{getStatus(c.status)}</td>
//                       <td className="flex justify-center gap-2 py-2">
//                         <button
//                           onClick={() => navigate(`/edit-complaint/${c._id}`)}
//                           className="bg-blue-100 p-2 rounded-full hover:bg-blue-200"
//                         >
//                           <FaEdit className="text-blue-600" />
//                         </button>

//                         <button
//                           onClick={() => handleDelete(c._id)}
//                           className="bg-red-100 p-2 rounded-full hover:bg-red-200"
//                         >
//                           <FaTrash className="text-red-600" />
//                         </button>

//                         <button
//                           onClick={() => handleReapply(c)}
//                           className="bg-green-100 p-2 rounded-full hover:bg-green-200"
//                         >
//                           <FaRedo className="text-green-600" />
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CitizenReportDashboard;



import React, { useEffect, useState, useMemo } from "react";
import CitizenNavbar from "../../components/common/CitizenNavbar";
import { FaCheckCircle, FaClock, FaSpinner, FaClipboardList, FaEdit, FaTrash, FaRedo } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { getComplaints, deleteComplaint, reapplyComplaint } from "../../services/complaintService";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import moment from "moment"; // To format date
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";  // For working with markers

function CitizenReportDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [searchAppNo, setSearchAppNo] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch complaints data
  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const data = await getComplaints();
        setComplaints(data || []);
      } catch {
        toast.error("Failed to fetch complaints");
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  // Optimized Filter + Sort
  const filteredComplaints = useMemo(() => {
    return complaints
      .filter((c) => {
        const title = c.title?.toLowerCase() || "";
        const appNo = c.applicationNumber?.toLowerCase() || "";

        return (
          (filter === "all" || c.status === filter) &&
          title.includes(search.toLowerCase()) &&
          appNo.includes(searchAppNo.toLowerCase())
        );
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [complaints, filter, search, searchAppNo]);

  // Stats calculation
  const stats = useMemo(() => {
    const result = { total: complaints.length, pending: 0, inProgress: 0, resolved: 0 };
    complaints.forEach((c) => {
      if (c.status === "pending") result.pending++;
      else if (c.status === "in_progress") result.inProgress++;
      else if (c.status === "resolved") result.resolved++;
    });
    return result;
  }, [complaints]);

  // Department data for chart
  const departmentData = useMemo(() => {
    const map = {};
    complaints.forEach((c) => {
      const dept = c.departmentId?.name || "N/A";
      map[dept] = (map[dept] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [complaints]);

  // Get status badge
  const getStatus = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      in_progress: "bg-blue-100 text-blue-700",
      resolved: "bg-green-100 text-green-700",
    };

    const icons = {
      pending: <FaClock />,
      in_progress: <FaSpinner className="animate-spin" />,
      resolved: <FaCheckCircle />,
    };

    return (
      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${styles[status] || "bg-gray-100"}`}>
        {icons[status]} {status.replace("_", " ").toUpperCase()}
      </span>
    );
  };

  // Delete complaint
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((c) => c._id !== id));
      toast.success("Deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  // Reapply complaint
  const handleReapply = async (c) => {
    try {
      await reapplyComplaint({
        title: c.title,
        description: c.description,
        departmentId: c.departmentId?._id,
      });
      toast.success("Re-submitted");
    } catch {
      toast.error("Failed");
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <FaSpinner className="animate-spin text-4xl text-blue-500" />
        <p className="mt-2 text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <CitizenNavbar />
      <Toaster position="top-right" />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[{ title: "Total", value: stats.total, icon: <FaClipboardList />, color: "bg-gray-100 text-gray-700" },
          { title: "Pending", value: stats.pending, icon: <FaClock />, color: "bg-yellow-100 text-yellow-700" },
          { title: "In Progress", value: stats.inProgress, icon: <FaSpinner />, color: "bg-blue-100 text-blue-700" },
          { title: "Resolved", value: stats.resolved, icon: <FaCheckCircle />, color: "bg-green-100 text-green-700" }].map(
            (item, i) => (
              <div key={i} className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{item.title}</p>
                  <h2 className="text-2xl font-bold">{item.value}</h2>
                </div>
                <div className={`p-3 rounded-full ${item.color}`}>{item.icon}</div>
              </div>
            )
          )}
        </div>

        <div className="border-t-4 border-blue-100 pt-4 ease-in-out duration-300">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Department Analytics</h2>

          <div className="flex space-x-4">
            {/* Left-hand side: Graph */}
            <div className="w-1/2">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={departmentData}>
                  <XAxis dataKey="name" stroke="#4A5568" />
                  <YAxis allowDecimals={false} stroke="#4A5568" />
                  <Tooltip contentStyle={{ backgroundColor: "#f7fafc", borderRadius: "5px", border: "1px solid #e2e8f0" }} />
                  <Bar dataKey="count" fill="#3182ce" radius={[10, 10, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Right-hand side: Map */}
            <div className="w-1/2 h-[250px]">
              <MapContainer center={[30.90145310720509, 75.8356173790278]} zoom={13} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                {/* Add a marker for each complaint */}
                {complaints.map((complaint) => (
                  complaint.location && (
                    <Marker
                      key={complaint._id}
                      position={[parseFloat(complaint.location.split(",")[0]), parseFloat(complaint.location.split(",")[1])]}
                    >
                      <Popup>
                        <span>{complaint.title}</span><br />
                        <small>{moment(complaint.createdAt).format("MMM D, YYYY")}</small>
                      </Popup>
                    </Marker>
                  )
                ))}
              </MapContainer>
            </div>
          </div>
        </div>

        {/* Filter + Table */}
        <div className="bg-white rounded-xl shadow">
          {/* Filters */}
          <div className="p-4 flex flex-wrap gap-3 items-center bg-gray-50 border-b">
            <input
              placeholder="🔍 Search title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            />
            <input
              placeholder="🔢 App No..."
              value={searchAppNo}
              onChange={(e) => setSearchAppNo(e.target.value)}
              className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-y-auto max-h-[420px]">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  <th className="py-2">App No</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredComplaints.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-12">
                      <FaClipboardList className="text-4xl mx-auto mb-3 text-gray-300" />
                      <p className="text-gray-500 text-lg">No complaints yet</p>
                      <p className="text-sm text-gray-400">Start by reporting an issue</p>

                      <button
                        onClick={() => navigate("/report")}
                        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                      >
                        + Report Complaint
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredComplaints.map((c) => (
                    <tr key={c._id} className="border-t hover:bg-blue-50 transition text-center">
                      <td>{c.applicationNumber}</td>
                      <td className="font-medium">{c.title}</td>
                      {/* <td>
                        
                        <span className="tooltip">
                          {c.description ? `${c.description.slice(0, 30)}...` : 'No description available'}
                          <span className="tooltiptext">{c.description}</span>
                        </span>
                      </td> */}
                      <td>
  {/* Show truncated description */}
  <span className="tooltip">
    {c.description ? `${c.description.slice(0, 30)}...` : 'No description available'}
    <span className="tooltiptext">
      {/* Full description appears on hover */}
      {c.description ? c.description : 'No description available'}
    </span>
  </span>
</td>
                      
                      <td>{moment(c.createdAt).format("MMM D, YYYY")}</td>
                      <td>
                        {/* Location with a clickable link to Google Maps */}
                        {c.location ? (
                          <a
                            href={`https://www.google.com/maps?q=${c.location}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 underline"
                          >
                            View on Map
                          </a>
                        ) : (
                          <span>No location</span>
                        )}
                      </td>
                      <td>{getStatus(c.status)}</td>
                      <td>
                        {/* Image if available */}
                        {c.image ? (
                          <img
                            src={`path_to_images/${c.image}`} // Adjust path as necessary
                            alt="Complaint"
                            className="w-16 h-16 object-cover"
                          />
                        ) : (
                          <span>No image</span>
                        )}
                      </td>
                      <td className="flex justify-center gap-2 py-2">
                        <button
                          onClick={() => navigate(`/edit-complaint/${c._id}`)}
                          className="bg-blue-100 p-2 rounded-full hover:bg-blue-200"
                        >
                          <FaEdit className="text-blue-600" />
                        </button>

                        <button
                          onClick={() => handleDelete(c._id)}
                          className="bg-red-100 p-2 rounded-full hover:bg-red-200"
                        >
                          <FaTrash className="text-red-600" />
                        </button>

                        <button
                          onClick={() => handleReapply(c)}
                          className="bg-green-100 p-2 rounded-full hover:bg-green-200"
                        >
                          <FaRedo className="text-green-600" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CitizenReportDashboard;