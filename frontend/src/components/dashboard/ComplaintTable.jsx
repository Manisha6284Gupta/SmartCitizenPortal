
// import React from "react";
// import ComplaintRow from "./ComplaintRow";

// function ComplaintTable({ complaints }) {
//   return (
//     <div className="overflow-x-auto bg-white p-4 rounded-lg shadow">
      
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-100">
//           <tr className="text-center text-gray-700 uppercase text-sm">
//             <th className="p-3">App. No.</th>
//              <th className="p-3">Date Of Complaint</th>
//             <th className="p-3">Title</th>
//             <th className="p-3">Citizen</th>
//             <th className="p-3">Location</th>
//             <th className="p-3">Image</th>
//             <th className="p-3">Status</th>
//              <th className="p-3">Take action</th>
//           </tr>
//         </thead>
//          <tbody className="divide-y divide-gray-200">
//           {complaints.map((c) => (
//             <ComplaintRow key={c._id} complaint={c} />
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default ComplaintTable;


import React from "react";
import ComplaintRow from "./ComplaintRow";

function ComplaintTable({ complaints }) {
  return (
    <div className="overflow-x-auto bg-white p-4 rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-200">
        {/* Table Header */}
        <thead className="bg-gray-100 sticky top-0 z-10">
          <tr className="text-center text-gray-700 uppercase text-sm">
            <th className="p-3">App. No.</th>
            <th className="p-3">Date Of Complaint</th>
            <th className="p-3">Title</th>
            <th className="p-3">Citizen</th>
            <th className="p-3">Location</th>
            <th className="p-3">Image</th>
            <th className="p-3">Status</th>
            <th className="p-3">Take Action</th>
          </tr>
        </thead>

        {/* Table Body with Scroll */}
        <tbody
          className="divide-y divide-gray-200 overflow-y-auto"
          style={{ maxHeight: "400px" }} // Adjust the height as necessary
        >
          {complaints.map((c) => (
            <ComplaintRow key={c._id} complaint={c} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintTable;