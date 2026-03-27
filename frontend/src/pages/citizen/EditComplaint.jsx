
import React, { useEffect, useState } from 'react';
import CitizenNavbar from '../../components/common/CitizenNavbar';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useParams, useNavigate } from 'react-router-dom';

function EditComplaint() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);

  // 🔹 Fetch Complaint
  const fetchComplaint = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/complaints/${id}`,
        { withCredentials: true }
      );

      setFormData({
        title: res.data.title,
        description: res.data.description
      });

    } catch (error) {
      toast.error("Failed to fetch complaint");
    }
  };

  useEffect(() => {
    if (id) fetchComplaint();
  }, [id]);

  // 🔹 Update Complaint
  const handleUpdate = async () => {
    if (!formData.title || !formData.description) {
      return toast.error("All fields are required");
    }

    try {
      setLoading(true);

      await axios.put(
        `http://localhost:3000/api/complaints/edit-complaint/${id}`,
        formData,
        { withCredentials: true }
      );
      // await axios.put(
      //   `http://localhost:3000/api/complaints/edit/${id}`,
      //   formData,
      //   { withCredentials: true }
      // );


      toast.success("Complaint updated successfully");

      setTimeout(() => {
        navigate("/my-complaints");
      }, 1200);

    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <CitizenNavbar />

      <div className="flex justify-center items-center py-10 px-4">
        <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">

          <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Edit Complaint
          </h1>

          <input
            type="text"
            placeholder="Enter complaint title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            rows="4"
            placeholder="Enter description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full mb-6 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleUpdate}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Complaint"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default EditComplaint;