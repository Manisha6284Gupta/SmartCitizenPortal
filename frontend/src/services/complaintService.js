// import axiosInstance from "../utils/axiosInstance";

// // 🔹 Get all complaints
// export const getComplaints = async () => {
//   const res = await axiosInstance.get("/complaints/my");
//   return res.data;
// };

// // 🔹 Create complaint
// export const createComplaint = async (complaintData) => {
//   const res = await axiosInstance.post("/", complaintData);
//   return res.data;
// };

// // 🔹 Delete complaint
// export const deleteComplaint = async (id) => {
//   const res = await axiosInstance.delete(`/complaints/${id}`);
//   return res.data;
// };

// // 🔹 Update complaint
// export const updateComplaint = async (id, data) => {
//   const res = await axiosInstance.put(`/complaints/${id}`, data);
//   return res.data;
// };

// // 🔹 Reapply complaint
// export const reapplyComplaint = async (data) => {
//   const res = await axiosInstance.post("/complaints/recreate", data);
//   return res.data;
// };


import axiosInstance from "../utils/axiosInstance";

const BASE_URL = "/complaints"; // All complaint routes start with this

// 🔹 Get all complaints
export const getComplaints = async () => {
  const res = await axiosInstance.get(`${BASE_URL}/my-complaints`);
  return res.data.data;
};

// 🔹 Create complaint
export const createComplaint = async (complaintData) => {
  const res = await axiosInstance.post(
    `${BASE_URL}`,
    complaintData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      withCredentials: true, // important if using cookies
    }
  );
  return res.data;
};

// 🔹 Delete complaint
// export const deleteComplaint = async (id) => {
//   const res = await axiosInstance.delete(`${BASE_URL}/${id}`);
//   return res.data;
// };


// import axiosInstance from "./axiosInstance"; // axios with baseURL + auth

export const deleteComplaint = async (id) => {
  const res = await axiosInstance.delete(`/complaints/${id}`);
  return res.data;
};

// 🔹 Update complaint
export const updateComplaint = async (id, data) => {
  const res = await axiosInstance.put(`${BASE_URL}/${id}`, data);
  return res.data;
};

// 🔹 Reapply complaint
export const reapplyComplaint = async (data) => {
  const res = await axiosInstance.post(`${BASE_URL}/recreate`, data);
  return res.data;
};