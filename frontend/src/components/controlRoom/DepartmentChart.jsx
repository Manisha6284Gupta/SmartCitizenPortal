// import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";

// function DepartmentChart({ data }) {
//   return (
//     <div className="w-full h-80 bg-white rounded-2xl shadow-md p-4">
      
//       <h2 className="text-lg font-semibold mb-3 text-gray-700">
//         📊 Department-wise Complaint Status
//       </h2>

//       <ResponsiveContainer width="100%" height="100%">
//         <BarChart data={data}>
//           <XAxis dataKey="department" />
//           <YAxis />
//           <Tooltip />
//           <Legend />

//           <Bar dataKey="pending" stackId="a" fill="#f59e0b" />
//           <Bar dataKey="inProgress" stackId="a" fill="#3b82f6" />
//           <Bar dataKey="resolved" stackId="a" fill="#10b981" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

// export default DepartmentChart;


import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function DepartmentChart({ data }) {
  return (
    <div className="w-full h-80 bg-white rounded-2xl shadow-md p-4">

      {/* <h2 className="text-lg font-semibold mb-3 text-gray-700">
        📊 Department-wise Complaint Status
      </h2> */}

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={5}>

          {/* 🔥 Grid for better UI */}
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="department" />
          <YAxis />
          <Tooltip />
          <Legend />

          {/* ❌ Removed stackId → now grouped */}
          <Bar dataKey="pending" fill="#f59e0b" />
          <Bar dataKey="inProgress" fill="#3b82f6" />
          <Bar dataKey="resolved" fill="#10b981" />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default DepartmentChart;