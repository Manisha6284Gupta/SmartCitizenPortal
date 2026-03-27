// // import React from "react";
// // import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// // function DashboardChart({ stats }) {

// //   const data = [
// //     { name: "Pending", value: stats.pending },
// //     { name: "In Progress", value: stats.inProgress },
// //     { name: "Resolved", value: stats.resolved }
// //   ];

// //   return (
// //     <div className="bg-white p-6 rounded shadow">

// //       <h2 className="text-lg font-semibold mb-4">
// //         Complaint Analytics
// //       </h2>

// //       <ResponsiveContainer width="50%" height={250}>
// //         <BarChart data={data}>
// //           <XAxis dataKey="name" />
// //           <YAxis />
// //           <Tooltip />
// //           <Bar dataKey="value" fill="#3b82f6" />
// //         </BarChart>
// //       </ResponsiveContainer>

// //     </div>
// //   );
// // }

// // export default DashboardChart;



import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

// function DashboardChart({ stats }) {
//   const data = [
//     { name: "pending", value: stats.pending || 0, color: "#facc15" },       // yellow
//     { name: "in_progress", value: stats.in_progress || 0, color: "#3b82f6" }, // blue
//     { name: "resolved", value: stats.resolved || 0, color: "#10b981" }       
//   ];

//   return (
//     <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
//       <h2 className="text-lg font-semibold mb-6 text-gray-700">
//         Complaint Analytics
//       </h2>

//       <ResponsiveContainer width="50%" height={300}>
//         <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
//           <XAxis dataKey="name" tick={{ fill: '#374151', fontSize: 14 }} />
//           <YAxis tick={{ fill: '#374151', fontSize: 12 }} />
//           <Tooltip 
//             contentStyle={{ backgroundColor: '#f3f4f6', borderRadius: '8px', border: 'none', padding: '10px' }} 
//             itemStyle={{ color: '#111827' }}
//           />
//           <Bar dataKey="value" radius={[5, 5, 0, 0]}>
//             {data.map((entry, index) => (
//               <Cell key={`cell-${index}`} fill={entry.color} />
//             ))}
//           </Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }




function DashboardChart({ stats = {} }) {
  const data = [
    { name: "Pending", value: stats.pending || 0, color: "#facc15" },
    { name: "In Progress", value: stats.in_progress || 0, color: "#3b82f6" },
    { name: "Resolved", value: stats.resolved || 0, color: "#10b981" }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <h2 className="text-lg font-semibold mb-6 text-gray-700">
        Complaint Analytics
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value">
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

 export default DashboardChart;


