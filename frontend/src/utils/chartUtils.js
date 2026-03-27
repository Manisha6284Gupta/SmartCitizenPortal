// export const getDepartmentChartData = (complaints) => {
//   return Object.values(
//     complaints.reduce((acc, c) => {
//       const dept = c.departmentId?.name || "Unknown";

//       if (!acc[dept]) {
//         acc[dept] = {
//           department: dept,
//           pending: 0,
//           inProgress: 0,
//           resolved: 0,
//         };
//       }

//       if (c.status === "pending") acc[dept].pending++;
//       else if (c.status === "inProgress") acc[dept].inProgress++;
//       else if (c.status === "resolved") acc[dept].resolved++;

//       return acc;
//     }, {})
//   );
// };



export const getDepartmentChartData = (complaints) => {
  // ✅ Safety check (VERY IMPORTANT)
  if (!Array.isArray(complaints)) return [];

  return Object.values(
    complaints.reduce((acc, c) => {
      const dept = c.departmentId?.name || "Unknown";

      if (!acc[dept]) {
        acc[dept] = {
          department: dept,
          pending: 0,
          inProgress: 0,
          resolved: 0,
        };
      }

      if (c.status === "pending") acc[dept].pending++;
      else if (c.status === "inProgress") acc[dept].inProgress++;
      else if (c.status === "resolved") acc[dept].resolved++;

      return acc;
    }, {})
  );
};