import React, { useEffect, useState } from "react";
import axios from "axios";
import CitizenNavbar from "../../components/common/CitizenNavbar";
import toast from "react-hot-toast";

function MyComplaints() {

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchComplaints = async () => {
      try {

        const res = await axios.get(
          "http://localhost:3000/api/issues",
          {
            withCredentials: true  
          }
        );

        setComplaints(res.data);

      } catch (error) {
        console.error(error.response?.data || error.message);
        toast.success("Failed to fetch complaints");

        // alert("Failed to fetch complaints");
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();

  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading complaints...</p>;
  }

  if (complaints.length === 0) {
    return (
      <div>
        <CitizenNavbar />
        <p className="text-center mt-10">
          You have not submitted any complaints yet.
        </p>
      </div>
    );
  }

  return (
    <div>

      <CitizenNavbar />

      <div className="min-h-screen bg-gray-100 p-8">

        <h1 className="text-3xl font-bold mb-6 text-gray-900">
          My Complaints
        </h1>

        <div className="grid gap-6">

          {complaints.map((complaint) => (

            <div
              key={complaint._id}
              className="bg-white shadow rounded-lg p-6"
            >

              <h2 className="text-xl font-semibold mb-2">
                {complaint.title}
              </h2>

              <p className="text-gray-700 mb-2">
                {complaint.description}
              </p>

              <p className="text-sm text-gray-500">
                Status:{" "}
                <span
                  className={`font-medium ${
                    complaint.status === "resolved"
                      ? "text-green-600"
                      : complaint.status === "pending"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {complaint.status}
                </span>
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Submitted on:{" "}
                {new Date(complaint.createdAt).toLocaleDateString()}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default MyComplaints;