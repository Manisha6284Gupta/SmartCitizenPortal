
// import React, { useEffect, useState, useMemo } from "react";
// import axios from "axios";

// import Sidebar from "../../components/dashboard/Sidebar";
// import TopNavbar from "../../components/dashboard/TopNavbar";
// import StatsCard from "../../components/dashboard/StatsCard";
// import ComplaintTable from "../../components/dashboard/ComplaintTable";
// import DashboardMap from "./DashboardMap";
// import DashboardCard from "../../components/dashboard/DashboardChart"

// function DepartmentDashboard() {
//   const [stats, setStats] = useState({
//     total: 0,
//     pending: 0,
//     inProgress: 0,
//     resolved: 0,
//   });

//   const [complaints, setComplaints] = useState([]);
//   const [userName, setUserName] = useState("");
//   const [loading, setLoading] = useState(true);

//   const [filters, setFilters] = useState({
//     status: "all",
//     search: "",
//     date: "",
//     sort: "latest",
//   });

//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // Fetch Data
//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:3000/api/dashboard",
//           { withCredentials: true }
//         );

//         setStats(res.data.stats || {});
//         setComplaints(res.data.complaints || []);
//         setUserName(res.data.userName || "");
//       } catch (error) {
//         console.error("Dashboard fetch error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   // OPTIMIZED FILTER (useMemo for performance)
//   const filteredComplaints = useMemo(() => {
//     return complaints
//       .filter((c) => {
//         const matchesStatus =
//           filters.status === "all" || c.status === filters.status;

//         const matchesSearch =
//           c.title?.toLowerCase().includes(filters.search.toLowerCase()) ||
//           c.citizenId?.name
//             ?.toLowerCase()
//             .includes(filters.search.toLowerCase());

//         const matchesDate =
//           !filters.date ||
//           new Date(c.createdAt).toDateString() ===
//             new Date(filters.date).toDateString();

//         return matchesStatus && matchesSearch && matchesDate;
//       })
//       .sort((a, b) =>
//         filters.sort === "latest"
//           ? new Date(b.createdAt) - new Date(a.createdAt)
//           : new Date(a.createdAt) - new Date(b.createdAt)
//       );
//   }, [complaints, filters]);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-lg">
//         ⏳ Loading dashboard...
//       </div>
//     );
//   }

//   return (
//     <div className="flex min-h-screen relative">

    
//       <div
//         className="absolute inset-0 z-0"
//         style={{
//           backgroundImage: "url('/dashboard-bg.png')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           filter: "brightness(0.4)",
//         }}
//       />

     
//       <div
//         className={`fixed inset-y-0 left-0 z-20 transform transition-transform duration-300 
//         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
//         lg:translate-x-0 lg:static`}
//       >
//         <Sidebar />
//       </div>

//       {/* Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/30 z-10 lg:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/*  Main Content */}
//       <div className="flex-1 flex flex-col z-10">

//         <TopNavbar
//           userName={userName}
//           onProfileClick={() => setSidebarOpen(!sidebarOpen)}
//         />

//         <div className="p-2 md:p-2  space-y-5">

//           {/* Top Section */}
//           <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">



//             <div className="lg:col-span-1">
//               <DashboardCard/>

             

//             </div>

            

// <div className="lg:col-span-3 bg-white/80 backdrop-blur-md rounded-xl shadow-md h-[400px] overflow-hidden">
//   <div className="h-full w-full">
//     <DashboardMap complaints={filteredComplaints} />
//   </div>
// </div>

//  {/* <DashboardCard/> */}


//           </div>

//           {/*  FILTER BAR */}
//           <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md space-y-3">

//             {/* <div className="flex flex-col md:flex-row md:justify-between gap-3">

//               <input
//                 type="text"
//                 placeholder="🔍 Search complaints..."
//                 value={filters.search}
//                 onChange={(e) =>
//                   setFilters((prev) => ({ ...prev, search: e.target.value }))
//                 }
//                 className="p-2 border rounded w-full md:w-1/3 focus:ring-2 focus:ring-blue-400"
//               />

//                <div className="lg:col-span-1">
//               <StatsCard
//                 data={stats}
//                 onClickStatus={(status) =>
//                   setFilters((prev) => ({ ...prev, status }))
//                 }
//               />
//             </div>

//               <p className="text-sm text-gray-600">
//                 Showing{" "}
//                 <span className="font-semibold">
//                   {filteredComplaints.length}
//                 </span>{" "}
//                 complaints
//               </p>
//             </div> */}
//             <div className="flex flex-col lg:flex-row items-center gap-4">

//   {/* LEFT: StatsCard */}
//   <div className="w-full lg:w-auto">
//     <StatsCard
//       data={stats}
//       onClickStatus={(status) =>
//         setFilters((prev) => ({ ...prev, status }))
//       }
//     />
//   </div>

//   {/* CENTER: Search Bar */}
//   <input
//     type="text"
//     placeholder="🔍 Search complaints..."
//     value={filters.search}
//     onChange={(e) =>
//       setFilters((prev) => ({ ...prev, search: e.target.value }))
//     }
//     className="p-2 border rounded w-full lg:flex-1 focus:ring-2 focus:ring-blue-400"
//   />

//   {/* RIGHT: Count */}
//   <p className="text-sm text-gray-600 whitespace-nowrap">
//     Showing{" "}
//     <span className="font-semibold">
//       {filteredComplaints.length}
//     </span>{" "}
//     complaints
//   </p>

// </div>

//             <div className="flex flex-wrap gap-3 items-center">

//               {["all", "pending", "in_progress", "resolved"].map((status) => (
//                 <button
//                   key={status}
//                   onClick={() =>
//                     setFilters((prev) => ({ ...prev, status }))
//                   }
//                   className={`px-4 py-1 rounded-full text-sm capitalize ${
//                     filters.status === status
//                       ? "bg-blue-600 text-white shadow"
//                       : "bg-gray-200 hover:bg-gray-300"
//                   }`}
//                 >
//                   {status.replace("_", " ")}
//                 </button>
//               ))}

//               <input
//                 type="date"
//                 value={filters.date}
//                 onChange={(e) =>
//                   setFilters((prev) => ({ ...prev, date: e.target.value }))
//                 }
//                 className="p-2 border rounded"
//               />

//               <select
//                 value={filters.sort}
//                 onChange={(e) =>
//                   setFilters((prev) => ({ ...prev, sort: e.target.value }))
//                 }
//                 className="p-2 border rounded"
//               >
//                 <option value="latest">Newest</option>
//                 <option value="oldest">Oldest</option>
//               </select>

//               <button
//                 onClick={() =>
//                   setFilters({
//                     status: "all",
//                     search: "",
//                     date: "",
//                     sort: "latest",
//                   })
//                 }
//                 className="ml-auto text-red-500 text-sm hover:underline"
//               >
//                 Reset
//               </button>
//             </div>
//           </div>

//           {/* Table */}
//           <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-md p-4">
//             <ComplaintTable complaints={filteredComplaints} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default DepartmentDashboard;




// import React, { useEffect, useState, useMemo } from "react";
// import axios from "axios";

// import Sidebar from "../../components/dashboard/Sidebar";
// import TopNavbar from "../../components/dashboard/TopNavbar";
// import StatsCard from "../../components/dashboard/StatsCard";
// import ComplaintTable from "../../components/dashboard/ComplaintTable";
// import DashboardMap from "./DashboardMap";
// import DashboardCard from "../../components/dashboard/DashboardChart";

// function DepartmentDashboard() {
//   const [stats, setStats] = useState({
//     total: 0,
//     pending: 0,
//     inProgress: 0,
//     resolved: 0,
//     overdue: 0,
//   });

//   const [complaints, setComplaints] = useState([]);
//   const [userName, setUserName] = useState("");
//   const [loading, setLoading] = useState(true);

//   const [filters, setFilters] = useState({
//     status: "all",
//     search: "",
//     date: "",
//     sort: "latest",
//   });

//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   /* ================= FETCH DATA ================= */
//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:3000/api/dashboard",
//           { withCredentials: true }
//         );

//         setStats(res.data.stats || {});
//         setComplaints(res.data.complaints || []);
//         setUserName(res.data.userName || "");
//       } catch (error) {
//         console.error("Dashboard fetch error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   /* ================= FILTER LOGIC ================= */
//   const filteredComplaints = useMemo(() => {
//     return complaints
//       .filter((c) => {
//         const matchesStatus =
//           filters.status === "all" || c.status === filters.status;

//         const matchesSearch =
//           c.title?.toLowerCase().includes(filters.search.toLowerCase()) ||
//           c.citizenId?.name
//             ?.toLowerCase()
//             .includes(filters.search.toLowerCase()) ||
//           c.departmentId?.name
//             ?.toLowerCase()
//             .includes(filters.search.toLowerCase());

//         const matchesDate =
//           !filters.date ||
//           new Date(c.createdAt).toDateString() ===
//             new Date(filters.date).toDateString();

//         return matchesStatus && matchesSearch && matchesDate;
//       })
//       .sort((a, b) =>
//         filters.sort === "latest"
//           ? new Date(b.createdAt) - new Date(a.createdAt)
//           : new Date(a.createdAt) - new Date(b.createdAt)
//       );
//   }, [complaints, filters]);

//   /* ================= LOADING ================= */
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-lg">
//         ⏳ Loading dashboard...
//       </div>
//     );
//   }

//   /* ================= UI ================= */
//   return (
//     <div className="flex min-h-screen relative">

//       {/* Background */}
//       <div
//         className="absolute inset-0 z-0"
//         style={{
//           backgroundImage: "url('/dashboard-bg.png')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           filter: "brightness(0.4)",
//         }}
//       />

//       {/* Sidebar */}
//       <div
//         className={`fixed inset-y-0 left-0 z-20 transform transition-transform duration-300 
//         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
//         lg:translate-x-0 lg:static`}
//       >
//         <Sidebar />
//       </div>

//       {/* Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/30 z-10 lg:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* Main */}
//       <div className="flex-1 flex flex-col z-10">

//         <TopNavbar
//           userName={userName}
//           onMenuClick={() => setSidebarOpen(!sidebarOpen)}
//         />

//         <div className="p-3 space-y-5">

//           {/* Top Section */}
//           <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

//             <div className="lg:col-span-1">
//               <DashboardCard />
//             </div>

//             <div className="lg:col-span-3 bg-white/80 backdrop-blur-md rounded-xl shadow-md h-[400px] overflow-hidden">
//               <DashboardMap complaints={filteredComplaints} />
//             </div>
//           </div>

//           {/* FILTER BAR */}
//           <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md space-y-4">

//             <div className="flex flex-col lg:flex-row items-center gap-4">

//               {/* Stats */}
//               <StatsCard
//                 data={stats}
//                 onClickStatus={(status) =>
//                   setFilters((prev) => ({ ...prev, status }))
//                 }
//               />

//               {/* Search */}
//               <input
//                 type="text"
//                 placeholder="🔍 Search by title / citizen / department..."
//                 value={filters.search}
//                 onChange={(e) =>
//                   setFilters((prev) => ({
//                     ...prev,
//                     search: e.target.value,
//                   }))
//                 }
//                 className="p-2 border rounded w-full lg:flex-1 focus:ring-2 focus:ring-blue-400"
//               />

//               {/* Count */}
//               <p className="text-sm text-gray-600 whitespace-nowrap">
//                 Showing{" "}
//                 <span className="font-semibold">
//                   {filteredComplaints.length}
//                 </span>{" "}
//                 complaints
//               </p>
//             </div>

//             {/* Buttons */}
//             <div className="flex flex-wrap gap-2 items-center">

//               {["all", "pending", "in_progress", "resolved", "overdue"].map(
//                 (status) => (
//                   <button
//                     key={status}
//                     onClick={() =>
//                       setFilters((prev) => ({ ...prev, status }))
//                     }
//                     className={`px-4 py-1 rounded-full text-sm capitalize ${
//                       filters.status === status
//                         ? "bg-blue-600 text-white"
//                         : "bg-gray-200 hover:bg-gray-300"
//                     }`}
//                   >
//                     {status.replace("_", " ")}
//                   </button>
//                 )
//               )}

//               <input
//                 type="date"
//                 value={filters.date}
//                 onChange={(e) =>
//                   setFilters((prev) => ({
//                     ...prev,
//                     date: e.target.value,
//                   }))
//                 }
//                 className="p-2 border rounded"
//               />

//               <select
//                 value={filters.sort}
//                 onChange={(e) =>
//                   setFilters((prev) => ({
//                     ...prev,
//                     sort: e.target.value,
//                   }))
//                 }
//                 className="p-2 border rounded"
//               >
//                 <option value="latest">Newest</option>
//                 <option value="oldest">Oldest</option>
//               </select>

//               <button
//                 onClick={() =>
//                   setFilters({
//                     status: "all",
//                     search: "",
//                     date: "",
//                     sort: "latest",
//                   })
//                 }
//                 className="ml-auto text-red-500 text-sm hover:underline"
//               >
//                 Reset
//               </button>
//             </div>
//           </div>

//           {/* EMPTY STATE */}
//           {filteredComplaints.length === 0 ? (
//             <div className="bg-white p-6 rounded-xl text-center text-gray-500">
//               🚫 No complaints found
//             </div>
//           ) : (
//             <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-md p-4">
//               <ComplaintTable complaints={filteredComplaints} />
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default DepartmentDashboard;


import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import Sidebar from "../../components/dashboard/Sidebar";
import TopNavbar from "../../components/dashboard/TopNavbar";
import StatsCard from "../../components/dashboard/StatsCard";
import ComplaintTable from "../../components/dashboard/ComplaintTable";
import DashboardMap from "./DashboardMap";
import DashboardCard from "../../components/dashboard/DashboardChart";

function DepartmentDashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    overdue: 0,
  });

  const [complaints, setComplaints] = useState([]);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    status: "all",
    search: "",
    date: "",
    sort: "latest",
    department: "",
    citizen: "",
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/dashboard",
          { withCredentials: true }
        );
        setStats(res.data.stats || {});
        setComplaints(res.data.complaints || []);
        setUserName(res.data.userName || "");
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  /* ================= FILTER LOGIC ================= */
  const filteredComplaints = useMemo(() => {
    return complaints
      .filter((c) => {
        const matchesStatus =
          filters.status === "all" || c.status === filters.status;

        const matchesSearch =
          c.title?.toLowerCase().includes(filters.search.toLowerCase()) ||
          c.citizenId?.name
            ?.toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          c.departmentId?.name
            ?.toLowerCase()
            .includes(filters.search.toLowerCase());

        const matchesDate =
          !filters.date ||
          new Date(c.createdAt).toDateString() ===
            new Date(filters.date).toDateString();

        const matchesDepartment =
          !filters.department || c.departmentId?.name === filters.department;

        const matchesCitizen =
          !filters.citizen || c.citizenId?.name === filters.citizen;

        return (
          matchesStatus &&
          matchesSearch &&
          matchesDate &&
          matchesDepartment &&
          matchesCitizen
        );
      })
      .sort((a, b) =>
        filters.sort === "latest"
          ? new Date(b.createdAt) - new Date(a.createdAt)
          : new Date(a.createdAt) - new Date(b.createdAt)
      );
  }, [complaints, filters]);

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg">
        ⏳ Loading dashboard...
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="flex min-h-screen relative">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/dashboard-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.4)",
        }}
      />

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-20 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static`}
      >
        <Sidebar />
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col z-10">
        <TopNavbar
          userName={userName}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <div className="p-3 space-y-5">
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <DashboardCard />
            </div>

            <div className="lg:col-span-3 bg-white/80 backdrop-blur-md rounded-xl shadow-md h-[400px] overflow-hidden">
              <DashboardMap complaints={filteredComplaints} />
            </div>
          </div>

          {/* FILTER BAR */}
          <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md space-y-4">
            <div className="flex flex-col lg:flex-row items-center gap-4">
              <StatsCard
                data={stats}
                onClickStatus={(status) =>
                  setFilters((prev) => ({ ...prev, status }))
                }
              />

              {/* Search */}
              <input
                type="text"
                placeholder="🔍 Search by title / citizen / department..."
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    search: e.target.value,
                  }))
                }
                className="p-2 border rounded w-full lg:flex-1 focus:ring-2 focus:ring-blue-400"
              />

              {/* Count */}
              <p className="text-sm text-gray-600 whitespace-nowrap">
                Showing{" "}
                <span className="font-semibold">
                  {filteredComplaints.length}
                </span>{" "}
                complaints
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2 items-center">
              {["all", "pending", "in_progress", "resolved", "overdue"].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, status }))
                    }
                    className={`px-4 py-1 rounded-full text-sm capitalize ${
                      filters.status === status
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    {status.replace("_", " ")}
                  </button>
                )
              )}

              <input
                type="date"
                value={filters.date}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    date: e.target.value,
                  }))
                }
                className="p-2 border rounded"
              />

              <select
                value={filters.sort}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    sort: e.target.value,
                  }))
                }
                className="p-2 border rounded"
              >
                <option value="latest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>

              <button
                onClick={() =>
                  setFilters({
                    status: "all",
                    search: "",
                    date: "",
                    sort: "latest",
                    department: "",
                    citizen: "",
                  })
                }
                className="ml-auto text-red-500 text-sm hover:underline"
              >
                Reset
              </button>
            </div>
          </div>

          {/* EMPTY STATE */}
          {filteredComplaints.length === 0 ? (
            <div className="bg-white p-6 rounded-xl text-center text-gray-500">
              🚫 No complaints found
            </div>
          ) : (
            <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-md p-4">
              <ComplaintTable complaints={filteredComplaints} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DepartmentDashboard;