// import React from "react";

// export default function StatsCard({ title, value, icon, bg, color }) {
//   return (
//     <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-5 rounded-xl shadow-md flex items-center justify-between hover:shadow-lg transition">
//       <div>
//         <p className="text-sm text-gray-700">{title}</p>
//         <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
//       </div>
//       <div className={`p-3 rounded-full ${bg} ${color} text-xl`}>
//         {icon}
//       </div>
//     </div>
//   );
// }


import React from "react";
import CountUp from "react-countup";

export default function StatsCard({
  title,
  value = 0,
  icon,
  bg = "bg-blue-100",
  color = "text-blue-600",
  trend,
  loading = false
}) {
  return (
    <div
      className="
        relative overflow-hidden
        bg-white/70 backdrop-blur-xl
        border border-gray-200
        rounded-2xl
        p-5
        shadow-sm hover:shadow-xl
        transition-all duration-300
        flex items-center justify-between
        group
      "
    >

      {/* 🔵 Soft Gradient Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-100/40 to-purple-100/40"></div>

      {/* LEFT CONTENT */}
      <div className="z-10">
        <p className="text-sm text-gray-500 mb-1">{title}</p>

        {/* VALUE */}
        {loading ? (
          <div className="h-7 w-20 bg-gray-300 rounded animate-pulse"></div>
        ) : (
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            <CountUp end={value} duration={1.2} />
          </h3>
        )}

        {/* TREND */}
        {!loading && trend && (
          <p
            className={`text-xs mt-1 font-medium flex items-center gap-1 ${
              trend.startsWith("+")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            <span>
              {trend.startsWith("+") ? "▲" : "▼"}
            </span>
            {trend}
          </p>
        )}
      </div>

      {/* RIGHT ICON */}
      <div
        className={`
          z-10
          p-3 md:p-4
          rounded-xl
          ${bg} ${color}
          text-xl md:text-2xl
          shadow-inner
          group-hover:scale-110 transition-transform duration-300
        `}
      >
        {icon}
      </div>
    </div>
  );
}