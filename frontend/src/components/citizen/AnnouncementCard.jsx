// import React from "react";

// export default function AnnouncementCard({ announcements = [] }) {
//   return (
//     <div className="
//       w-full
//       bg-white/80 backdrop-blur-md
//       border border-gray-200
//       p-4 sm:p-5 md:p-6
//       rounded-xl sm:rounded-2xl
//       shadow-sm hover:shadow-md transition
//     ">

//       {/* Header */}
//       <div className="flex items-center justify-between mb-3 sm:mb-4">
//         <h3 className="
//           font-semibold 
//           text-base sm:text-lg md:text-xl 
//           text-gray-800
//         ">
//           📢 Announcements
//         </h3>

//         <span className="text-xs text-gray-500">
//           {announcements.length} items
//         </span>
//       </div>

//       {/* Content */}
//       {announcements.length === 0 ? (
//         <div className="text-center py-6 text-gray-500 text-sm">
//           🚫 No announcements available
//         </div>
//       ) : (
//         <ul className="
//           space-y-2 sm:space-y-3
//           max-h-44 sm:max-h-56 md:max-h-64
//           overflow-y-auto pr-1
//         ">
//           {announcements.map((a, i) => (
//             <li
//               key={i}
//               className="
//                 flex items-start gap-2
//                 bg-gray-50
//                 p-3
//                 rounded-lg
//                 hover:bg-gray-100
//                 transition
//               "
//             >
//               {/* Bullet */}
//               <span className="text-blue-500 mt-1 text-sm">•</span>

//               {/* Text */}
//               <p className="
//                 text-sm sm:text-base
//                 text-gray-700
//                 leading-relaxed
//                 break-words
//               ">
//                 {a.text}
//               </p>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

import React from "react";

export default function AnnouncementCard({ announcements = [] }) {
  return (
    <div className="w-full bg-white/80 backdrop-blur-md border border-gray-200 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-sm hover:shadow-md transition">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-base sm:text-lg md:text-xl text-gray-800 flex items-center gap-2">
          📢 Announcements
        </h3>

        <span className="text-xs text-gray-500">
          {announcements.length} items
        </span>
      </div>

      {/* Content */}
      {announcements.length === 0 ? (
        <div className="text-center py-6 text-gray-500 text-sm">
          🚫 No announcements available
        </div>
      ) : (
        <ul className="space-y-3 max-h-56 md:max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300">
          {announcements.map((a, i) => (
            <li
              key={a.id || i}
              className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition"
            >
              {/* Bullet */}
              <span className="text-blue-500 mt-1 text-lg">•</span>

              {/* Text */}
              <div className="flex-1">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed break-words">
                  {a.text}
                </p>

                {/* Optional Date */}
                {a.date && (
                  <span className="text-xs text-gray-400">
                    {new Date(a.date).toLocaleDateString()}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}