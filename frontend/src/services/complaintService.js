// services/complaintService.js

import axios from "axios";
import Cookies from "js-cookie";

const API_BASE_URL = "http://example.com/api";

export const getComplaints = async () => {
  const token = Cookies.get("authToken");

  const response = await axios.get(`${API_BASE_URL}/complaints`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const createComplaint = async (complaintData) => {
  const token = Cookies.get("authToken");

  const response = await axios.post(
    `${API_BASE_URL}/complaints`,
    complaintData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};