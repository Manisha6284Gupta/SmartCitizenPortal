// import React from "react";

// export default function TrackCard() {
//   return (
//     <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-md text-center">
//       <h3 className="font-semibold text-gray-800 mb-2">Track Complaint</h3>
//       <p className="text-sm text-gray-600 mb-4">Check real-time complaint status</p>
//       <button className="bg-white/10 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-lg border border-white/20 hover:bg-white/20 transition">
//         Track Now
//       </button>
//     </div>
//   );
// }


import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function TrackCard({ onTrack }) {
  const [applicationNumber, setApplicationNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async () => {
    if (!applicationNumber.trim()) return;

    setLoading(true);
    try {
      await onTrack(applicationNumber); // parent handles API call
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        relative overflow-hidden
        bg-white/70 backdrop-blur-xl
        border border-gray-200
        p-6 rounded-2xl
        shadow-sm hover:shadow-xl
        transition-all duration-300
      "
    >

      {/* 🔵 Glow Effect */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition bg-gradient-to-r from-blue-100/40 to-purple-100/40"></div>

      <div className="relative z-10 text-center">

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          📍 Track Complaint
        </h3>

        <p className="text-sm text-gray-500 mb-4">
          Enter your application number to check real-time status
        </p>

        {/* Input */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter Application ID (e.g. CMP123...)"
            value={applicationNumber}
            onChange={(e) => setApplicationNumber(e.target.value)}
            className="
              w-full px-3 py-2
              border border-gray-300
              rounded-lg
              focus:outline-none focus:ring-2 focus:ring-blue-500
              text-sm
            "
          />

          <button
            onClick={handleTrack}
            disabled={loading}
            className="
              flex items-center justify-center
              px-4 py-2
              bg-blue-600 text-white
              rounded-lg
              hover:bg-blue-700
              transition
              disabled:opacity-50
            "
          >
            {loading ? (
              <span className="animate-pulse">...</span>
            ) : (
              <FaSearch />
            )}
          </button>
        </div>

        {/* Quick Hint */}
        <p className="text-xs text-gray-400">
          Example: CMP17039293821
        </p>
      </div>
    </div>
  );
}