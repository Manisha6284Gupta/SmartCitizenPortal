import React from "react";

function ComplaintRow({ complaint }) {
  return (
    <tr className="text-center hover:bg-gray-50">

      {/* Title */}
      <td className="p-3 border">
        {complaint.title}
      </td>

      {/* Citizen Name */}
      <td className="p-3 border">
        {complaint.citizenId?.name || "Citizen"}
      </td>

      {/* Location */}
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

      {/* Image */}
      <td className="p-3 border">
        <img
          src={`http://localhost:3000/uploads/${complaint.image}`}
          alt="complaint"
          className="w-16 h-16 object-cover mx-auto rounded"
        />
      </td>

      {/* Status */}
      <td className="p-3 border font-semibold">
        {complaint.status === "pending" && (
          <span className="text-yellow-600">Pending</span>
        )}

        {complaint.status === "in_progress" && (
          <span className="text-orange-600">In Progress</span>
        )}

        {complaint.status === "resolved" && (
          <span className="text-green-600">Resolved</span>
        )}
      </td>

    </tr>
  );
}

export default ComplaintRow;