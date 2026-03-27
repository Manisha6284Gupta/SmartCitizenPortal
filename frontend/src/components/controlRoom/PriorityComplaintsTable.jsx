



// import React, { useState, useEffect, useRef} from "react";
// import { useNavigate } from "react-router-dom";


// function PriorityComplaintsTable({ data = [] }) {
//   const navigate = useNavigate();
//   const [filter, setFilter] = useState("all");

//   const [search, setSearch] = useState("");
//   const [displayData, setDisplayData] = useState([]);
//   const [titleFilter, setTitleFilter] = useState("");
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");
//   const tbodyRef = useRef(null);
//   const itemsPerLoad = 20;

//   useEffect(() => {
//     // status filter
//     const filtered = data
//       .filter((c) => (filter === "all" ? true : c.status === filter))
//       .filter((c) =>
//         c.applicationNumber.toLowerCase().includes(search.toLowerCase())
//       )
//       // Application number search
//       .filter((c) => c.applicationNumber.toLowerCase().includes(search.toLowerCase))

//       // Title filter
//       .filter((c) => c.title.toLowerCase().includes(titleFilter.toLowerCase()
//     )
//   )
//   // Date filter
//   .filter((c)=> {
//     const complaintDate = new Date(c.createdAt);
//     if (fromDate && complaintDate < new Date(fromDate)) return false;
//     if (toDate && complaintDate > new Date(toDate)) return false;

//     return true;
//   })

//       .slice(0, itemsPerLoad);

//     setDisplayData(filtered);
//   }, [filter, search, titleFilter, fromDate, toDate, data]);

//   const handleScroll = () => {
//     const tbody = tbodyRef.current;
//     if (!tbody) return;

//     const { scrollTop, scrollHeight, clientHeight } = tbody;
//     if (scrollTop + clientHeight >= scrollHeight - 5) {
//       const alreadyLoaded = displayData.length;
//       const moreItems = data
//         .filter((c) => (filter === "all" ? true : c.status === filter))
//         .filter((c) =>
//           c.applicationNumber.toLowerCase().includes(search.toLowerCase())
//         )
//         .slice(alreadyLoaded, alreadyLoaded + itemsPerLoad);

//       if (moreItems.length > 0) {
//         setDisplayData((prev) => [...prev, ...moreItems]);
//       }
//     }
//   };

//   const getStatusStyle = (status) => {
//     switch (status) {
//       case "pending":
//         return "bg-red-100 text-red-600";
//       case "inProgress":
//         return "bg-yellow-100 text-yellow-600";
//       case "resolved":
//         return "bg-green-100 text-green-600";
//       default:
//         return "bg-gray-100 text-gray-600";
//     }
//   };

// const handleReassign = (complaint) => {
//   try {
//     if (complaint.status === "send_back") {
//       navigate(`/complaints/reassign/${complaint._id}`);
//     }
//   } catch (error) {
//     console.error("Error Reassigning department", error);
//   }
// };

//   return (
//     <div className="p-4 bg-gray-50 min-h-screen">
//       {/* Filter + Search */}
//       <div className="flex flex-col sm:flex-row justify-between mb-4 gap-2">
//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//           className="border rounded-lg px-3 py-1 text-sm"
//         >
//           <option value="all">All</option>
//           <option value="pending">Pending</option>
//           <option value="inProgress">In Progress</option>
//           <option value="resolved">Resolved</option>
//           <option value="sendBack">Resolved</option>
//         </select>
        
//         {/* Application no. search */}
//         <input
//           type="text"
//           placeholder="Search by Application No."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded-lg px-3 py-1 text-sm flex-1"
//         />
//       </div>
//      {/* Title Filter */}
//       <input
//       type="text"
//       placeholder="Filter by Title"
//       value={titleFilter}
//       onChange={(e) => setTitleFilter(e.target.value)}
//       className="border rounded-lg px-3 text-sm"/>
//      {/* From Date */}
//      <input
//      type="date"
//      value={toDate}
//      onChange={(e) => setToDate(e.target.value)}
//      className="border rounded-lg px-3 py-1 text-sm"/>
//       <div className="border rounded-lg bg-white max-h-[90vh] overflow-auto">
//   <table className="min-w-full table-fixed text-left">
//     {/* Sticky Header */}
//     <thead className="bg-gray-100 sticky top-0 z-10">
//       <tr className="text-gray-500 border-b">
//         <th className="py-2 px-3 w-1/7">Application No.</th>
//         <th className="py-2 px-3 w-1/7">Title</th>
//         <th className="py-2 px-3 w-1/7">Department</th>
//         <th className="py-2 px-3 w-1/7">Status</th>
//         <th className="py-2 px-3 w-1/7">Date</th>
      
      
//         <th className="py-2 px-3 w-1/7">Send Back</th>
//           <th className="py-2 px-3 w-1/7">Reassigned To</th>
//         <th className="py-2 px-3 w-1/7">Actions</th>
//       </tr>
//     </thead>

//     <tbody>
//       {displayData.length === 0 ? (
//         <tr>
//           <td colSpan="8" className="text-center py-4 text-gray-400">
//             No complaints found
//           </td>
//         </tr>
//       ) : (
//         displayData.map((c) => (
//           <tr key={c._id} className="border-b hover:bg-gray-50 transition">
//             <td className="py-2 px-3 font-medium text-gray-700">{c.applicationNumber}</td>
//             <td className="py-2 px-3 text-gray-600">{c.title}</td>
//             <td className="py-2 px-3 text-gray-600">{c.departmentId?.name || "N/A"}</td>
//             <td className="py-2 px-3">
//               <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(c.status)}`}>
//                 {c.status.replace(/([A-Z])/g, " $1")}
//               </span>
//             </td>
//             <td className="py-2 px-3 text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</td>
//             <td className="py-2 px-3 text-gray-600">{c.assignedTo || "No"}</td>
//             <td className="py-2 px-3 text-gray-600">{c.priority || "Normal"}</td>
//             <td className="py-2 px-3 text-gray-600">
//               <button className="text-blue-600 text-sm bg-blue-50 p-2 rounded-full hover:bg-blue-200  mr-2" onClick={() => handleReassign(c)}>Reassign</button>
             
//             </td>
//           </tr>
//         ))
//       )}
//     </tbody>
//   </table>
// </div>

//     </div>
//   );
// }

// export default PriorityComplaintsTable;




import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";

function PriorityComplaintsTable({ data = [] }) {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [titleFilter, setTitleFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [displayData, setDisplayData] = useState([]);
  const [visibleCount, setVisibleCount] = useState(20);

  const containerRef = useRef(null);

  // 🔥 FILTER FIRST (IMPORTANT)
  const filteredData = useMemo(() => {
    return data
      .filter((c) => (filter === "all" ? true : c.status === filter))
      .filter((c) =>
        c.applicationNumber?.toLowerCase().includes(search.toLowerCase())
      )
      .filter((c) =>
        c.title?.toLowerCase().includes(titleFilter.toLowerCase())
      )
      .filter((c) => {
        const date = new Date(c.createdAt);
        if (fromDate && date < new Date(fromDate)) return false;
        if (toDate && date > new Date(toDate)) return false;
        return true;
      });
  }, [data, filter, search, titleFilter, fromDate, toDate]);

  // 🔥 PAGINATION (INFINITE SCROLL)
  useEffect(() => {
    setDisplayData(filteredData.slice(0, visibleCount));
  }, [filteredData, visibleCount]);

  // 🔥 SCROLL HANDLER
  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;

    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
      setVisibleCount((prev) => prev + 20);
    }
  };

  // 🔴 Logout / Navigation
  const handleReassign = (complaint) => {
    if (complaint.status === "send_back") {
      navigate(`/complaints/reassign/${complaint._id}`);
    }
  };

  // 🎨 Status style
  const getStatusStyle = (status) => {
    switch (status) {
      case "pending":
        return "bg-red-100 text-red-600";
      case "inProgress":
        return "bg-yellow-100 text-yellow-600";
      case "resolved":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // 🔄 Reset filters
  const resetFilters = () => {
    setFilter("all");
    setSearch("");
    setTitleFilter("");
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      
      {/* 🔷 FILTERS */}
      <div className="flex flex-wrap gap-2 mb-4 items-center">

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg px-3 py-1 text-sm"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="inProgress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="send_back">Send Back</option>
        </select>

        <input
          type="text"
          placeholder="Application No."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-1 text-sm"
        />

        <input
          type="text"
          placeholder="Title"
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
          className="border rounded-lg px-3 py-1 text-sm"
        />

        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="border rounded-lg px-3 py-1 text-sm"
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="border rounded-lg px-3 py-1 text-sm"
        />

        <button
          onClick={resetFilters}
          className="bg-gray-200 px-3 py-1 rounded-lg text-sm hover:bg-gray-300"
        >
          Reset
        </button>
      </div>

      {/* 🔷 TABLE */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="border rounded-lg bg-white max-h-[85vh] overflow-auto"
      >
        <table className="min-w-full table-fixed text-left">
          
          <thead className="bg-gray-100 sticky top-0 z-10">
            <tr className="text-gray-500 border-b">
              <th className="py-2 px-3">App No.</th>
              <th className="py-2 px-3">Title</th>
              <th className="py-2 px-3">Department</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Date</th>
              <th className="py-2 px-3">Assigned</th>
              <th className="py-2 px-3">Priority</th>
              <th className="py-2 px-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {displayData.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-4 text-gray-400">
                  No complaints found
                </td>
              </tr>
            ) : (
              displayData.map((c) => (
                <tr key={c._id} className="border-b hover:bg-gray-50 transition">
                  
                  <td className="py-2 px-3 font-medium">{c.applicationNumber}</td>
                  <td className="py-2 px-3">{c.title}</td>
                  <td className="py-2 px-3">{c.departmentId?.name || "N/A"}</td>

                  <td className="py-2 px-3">
                    <span className={`px-3 py-1 rounded-full text-xs ${getStatusStyle(c.status)}`}>
                      {c.status}
                    </span>
                  </td>

                  <td className="py-2 px-3">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-2 px-3">{c.assignedTo || "No"}</td>
                  <td className="py-2 px-3">{c.priority || "Normal"}</td>

                  <td className="py-2 px-3">
                    <button
                      onClick={() => handleReassign(c)}
                      className="text-blue-600 bg-blue-50 px-3 py-1 rounded hover:bg-blue-200"
                    >
                      Reassign
                    </button>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PriorityComplaintsTable;