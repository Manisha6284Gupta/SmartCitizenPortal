
// // // import React from "react";
// // // import { FaHourglassHalf, FaSpinner, FaCheckCircle, FaArrowUp, FaArrowDown } from "react-icons/fa";

// // // function StatsCard({ title, value, type, trend, bgImage }) {
// // //   // trend: "up" | "down" | null

// // //   const getIconAndColors = () => {
// // //     switch (type) {
// // //       case "pending":
// // //         return {
// // //           icon: <FaHourglassHalf className="w-7 h-7 text-white" />,
// // //           bg: "bg-gradient-to-br from-yellow-400 to-yellow-600",
// // //           text: "text-yellow-600",
// // //         };
// // //       case "in_progress":
// // //         return {
// // //           icon: <FaSpinner className="w-7 h-7 text-white animate-spin" />,
// // //           bg: "bg-gradient-to-br from-blue-400 to-blue-600",
// // //           text: "text-blue-600",
// // //         };
// // //       case "resolved":
// // //         return {
// // //           icon: <FaCheckCircle className="w-7 h-7 text-white" />,
// // //           bg: "bg-gradient-to-br from-green-400 to-green-600",
// // //           text: "text-green-600",
// // //         };
// // //       default:
// // //         return {
// // //           icon: <FaHourglassHalf className="w-7 h-7 text-white" />,
// // //           bg: "bg-gray-400",
// // //           text: "text-gray-600",
// // //         };
// // //     }
// // //   };

// // //   const { icon, bg, text } = getIconAndColors();

// // //   return (
// // //     <div className="relative bg-white p-6 rounded-lg shadow hover:shadow-2xl transform hover:scale-105 transition-all flex items-center gap-5 overflow-hidden">

// // //       {/* Background Image */}
// // //       {bgImage && (
// // //         <div
// // //           className="absolute inset-0 opacity-10"
// // //           style={{
// // //             backgroundImage: `url(${bgImage})`,
// // //             backgroundSize: "cover",
// // //             backgroundPosition: "center",
// // //             zIndex: 0,
// // //           }}
// // //         />
// // //       )}

// // //       {/* Colored Icon Background */}
// // //       <div className={`p-4 rounded-full flex items-center justify-center shadow-md z-10 ${bg}`}>
// // //         {icon}
// // //       </div>

// // //       {/* Stats */}
// // //       <div className="flex flex-col z-10">
// // //         <h2 className="text-gray-500 font-medium">{title}</h2>
// // //         <div className="flex items-center gap-2 mt-2">
// // //           <p className={`text-2xl font-bold ${text}`}>{value}</p>
// // //           {trend === "up" && <FaArrowUp className="text-green-500 w-4 h-4" />}
// // //           {trend === "down" && <FaArrowDown className="text-red-500 w-4 h-4" />}
// // //         </div>
// // //       </div>

// // //     </div>
// // //   );
// // // }

// // // export default StatsCard;
// // // // import React from 'react'

// // // // function StatsCard() {
// // // //   return (
// // // //     <div>
      
// // // //     </div>
// // // //   )
// // // // }

// // // // export default StatsCard




// // // // import React from "react";
// // // // import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// // // // function StatsCard({ stats }) {
// // // //   // stats = { pending: 5, inProgress: 3, resolved: 7 }
// // // //   const total = stats.pending + stats.in_progress + stats.resolved;

// // // //   const pieData = [
// // // //     { name: "Pending", value: stats.pending },
// // // //     { name: "In Progress", value: stats.in_progress },
// // // //     { name: "Resolved", value: stats.resolved },
// // // //   ];

// // // //   const COLORS = ["#FBBF24", "#3B82F6", "#22C55E"]; // yellow, blue, green

// // // //   return (
// // // //     <div className="bg-white rounded-lg shadow p-6 flex flex-col md:flex-row items-center gap-6">
      
// // // //       {/* Stats Summary */}
// // // //       <div className="flex flex-col gap-3 w-full md:w-1/2">
// // // //         <div className="flex justify-between">
// // // //           <span className="font-medium text-gray-500">Pending</span>
// // // //           <span className="font-bold text-yellow-600">{stats.pending}</span>
// // // //         </div>
// // // //         <div className="flex justify-between">
// // // //           <span className="font-medium text-gray-500">In Progress</span>
// // // //           <span className="font-bold text-blue-600">{stats.in_progress}</span>
// // // //         </div>
// // // //         <div className="flex justify-between">
// // // //           <span className="font-medium text-gray-500">Resolved</span>
// // // //           <span className="font-bold text-green-600">{stats.resolved}</span>
// // // //         </div>
// // // //         <div className="flex justify-between border-t pt-2 mt-2 font-bold text-gray-700">
// // // //           <span>Total</span>
// // // //           <span>{total}</span>
// // // //         </div>
// // // //       </div>

// // // //       {/* Pie Chart */}
// // // //       <div className="w-full md:w-1/2 h-64">
// // // //         <ResponsiveContainer width="100%" height="100%">
// // // //           <PieChart>
// // // //             <Pie
// // // //               data={pieData}
// // // //               dataKey="value"
// // // //               nameKey="name"
// // // //               cx="50%"
// // // //               cy="50%"
// // // //               outerRadius={80}
// // // //               label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
// // // //             >
// // // //               {pieData.map((entry, index) => (
// // // //                 <Cell key={`cell-${index}`} fill={COLORS[index]} />
// // // //               ))}
// // // //             </Pie>
// // // //             <Tooltip />
// // // //           </PieChart>
// // // //         </ResponsiveContainer>
// // // //       </div>

// // // //     </div>
// // // //   );
// // // // }

// // // // export default StatsCard;


// import React from "react";
// import { FaHourglassHalf, FaSpinner, FaCheckCircle, FaArrowUp, FaArrowDown } from "react-icons/fa";
// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// function StatsCard({ title, value, type, trend, bgImage, pieData }) {
//   // pieData = { pending: 5, inProgress: 3, resolved: 7 }

//   const getIconAndColors = () => {
//     switch (type) {
//       case "pending":
//         return {
//           icon: <FaHourglassHalf className="w-7 h-7 text-white" />,
//           bg: "bg-gradient-to-br from-yellow-400 to-yellow-600",
//           text: "text-yellow-600",
//         };
//       case "in_progress":
//         return {
//           icon: <FaSpinner className="w-7 h-7 text-white animate-spin" />,
//           bg: "bg-gradient-to-br from-blue-400 to-blue-600",
//           text: "text-blue-600",
//         };
//       case "resolved":
//         return {
//           icon: <FaCheckCircle className="w-7 h-7 text-white" />,
//           bg: "bg-gradient-to-br from-green-400 to-green-600",
//           text: "text-green-600",
//         };
//       default:
//         return {
//           icon: <FaHourglassHalf className="w-7 h-7 text-white" />,
//           bg: "bg-gray-400",
//           text: "text-gray-600",
//         };
//     }
//   };

//   const { icon, bg, text } = getIconAndColors();

//   const COLORS = ["#FBBF24", "#3B82F6", "#22C55E"]; // yellow, blue, green

//   const pieChartData = pieData
//     ? [
//         { name: "Pending", value: pieData.pending || 0 },
//         { name: "In Progress", value: pieData.inProgress || 0 },
//         { name: "Resolved", value: pieData.resolved || 0 },
//       ]
//     : [];

//   return (
//     <div className="relative bg-white p-6 rounded-lg shadow hover:shadow-2xl transform hover:scale-105 transition-all flex flex-col md:flex-row items-center gap-5 overflow-hidden">

//       {/* Background Image */}
//       {bgImage && (
//         <div
//           className="absolute inset-0 opacity-10"
//           style={{
//             backgroundImage: `url(${bgImage})`,
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             zIndex: 0,
//           }}
//         />
//       )}

//       {/* Colored Icon Background */}
//       <div className={`p-4 rounded-full flex items-center justify-center shadow-md z-10 ${bg}`}>
//         {icon}
//       </div>

//       {/* Stats & Pie */}
//       <div className="flex flex-col z-10 flex-1 md:flex-row md:items-center md:justify-between gap-4 w-full">

//         {/* Value & Trend */}
//         <div className="flex flex-col">
//           <h2 className="text-gray-500 font-medium">{title}</h2>
//           <div className="flex items-center gap-2 mt-2">
//             <p className={`text-2xl font-bold ${text}`}>{value}</p>
//             {trend === "up" && <FaArrowUp className="text-green-500 w-4 h-4" />}
//             {trend === "down" && <FaArrowDown className="text-red-500 w-4 h-4" />}
//           </div>
//         </div>

//         {/* Pie Chart */}
//         {pieData && (
//           <div className="w-32 h-32">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={pieChartData}
//                   dataKey="value"
//                   nameKey="name"
//                   innerRadius={30}
//                   outerRadius={50}
//                   paddingAngle={3}
//                   label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
//                 >
//                   {pieChartData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default StatsCard;




import React from "react";

function StatsCard({ data }) {
  // Ensure data always exists to prevent errors
  // const stats = data || { total: 0, pending: 0, inProgress: 0, resolved: 0 };

  // return (
  //   // <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full max-w-xs p-4 bg-white rounded-lg shadow">
      
  //    <div className="grid grid-cols-2 grid-rows-2 gap-4 w-16 w-30 h-16 sm:w-46 sm:h-46 p-4 bg-white rounded-lg shadow">      {/* Pending */}
  //     <div className="flex flex-col items-center justify-center p-4 bg-yellow-100 rounded">
  //       <p className="text-gray-500 font-medium">Pending</p>
  //       <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
  //     </div>

  //     {/* In Progress */}
  //     <div className="flex flex-col items-center justify-center p-4 bg-blue-100 rounded">
  //       <p className="text-gray-500 font-medium">In Progress</p>
  //       <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
  //     </div>

  //     {/* Resolved */}
  //     <div className="flex flex-col items-center justify-center p-4 bg-green-100 rounded">
  //       <p className="text-gray-500 font-medium">Resolved</p>
  //       <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
  //     </div>

  //     {/* Total */}
  //     <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded">
  //       <p className="text-gray-500 font-medium">Total</p>
  //       <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
  //     </div>

  //   </div>
  // );


  // function StatsCard({ data }) {
  const stats = data || { total: 0, pending: 0, inProgress: 0, resolved: 0 };

  return (
    <div className="flex items-center gap-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-lg shadow text-sm font-medium">
      
      <span className="text-yellow-600">
        Pending: <strong>{stats.pending}</strong>
      </span>

      <span className="text-blue-600">
        In Progress: <strong>{stats.inProgress}</strong>
      </span>

      <span className="text-green-600">
        Resolved: <strong>{stats.resolved}</strong>
      </span>

      <span className="text-gray-700">
        Total: <strong>{stats.total}</strong>
      </span>

    </div>
  );
}


export default StatsCard;