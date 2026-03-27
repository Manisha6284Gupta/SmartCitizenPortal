


import React from "react";
import { useNavigate } from "react-router-dom";

function ComplaintRow({ complaint }) {
  const navigate = useNavigate();

  // Navigate to the status update page (same tab)
  const openStatusUpdate = () => {
    navigate(`/complaints/update-status/${complaint._id}`);
  };

  return (
    <tr className="text-center hover:bg-gray-50 transition">
      <td className="p-3 border">{complaint.applicationNumber}</td>
      <td className="p-3 border font-mono">
        {new Date(complaint.createdAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </td>
      <td className="p-3 border">{complaint.title}</td>
      <td className="p-3 border">{complaint.citizenId?.name || "Citizen"}</td>
      <td className="p-3 border">
        <a
          href={`https://www.google.com/maps?q=${complaint.location}`}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          View Map
        </a>
      </td>
      <td className="p-3 border">
        <img
          src={`http://localhost:3000/uploads/${complaint.image}`}
          alt="complaint"
          className="w-16 h-16 object-cover mx-auto rounded"
        />
      </td>
      <td className="p-3 border font-semibold">
        {complaint.status === "pending" && (
          <span className="px-3 py-1 rounded bg-yellow-100 text-yellow-600">Pending</span>
        )}
        {complaint.status === "in_progress" && (
          <span className="px-3 py-1 rounded bg-orange-100 text-orange-600">In Progress</span>
        )}
        {complaint.status === "resolved" && (
          <span className="px-3 py-1 rounded bg-green-100 text-green-600">Resolved</span>
        )}
      </td>
      <td className="p-3 border">
        <button
          onClick={openStatusUpdate} // ✅ navigate to the new page
          className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 text-sm"
        >
          Update Status
        </button>
      </td>
    </tr>
  );
}

export default ComplaintRow;