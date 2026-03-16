import React, { useEffect, useState } from "react";
import DepartmentNavbar from "../../components/common/DepartmentNavbar";
import axios from "axios";

function DepartmentProfile() {
  const [department, setDepartment] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
    totalComplaints: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDepartmentData = async () => {
      try {

        const res = await axios.get(
          "http://localhost:3000/api/department/profile",
          {
            withCredentials: true // 🍪 send cookies automatically
          }
        );

        setDepartment(res.data.department);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDepartmentData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <DepartmentNavbar />

      <div className="max-w-4xl mx-auto p-6">
        {loading ? (
          <p className="text-gray-600">Loading profile...</p>
        ) : (
          <div className="bg-white p-8 rounded-lg shadow-md">

            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {department.name} Profile
            </h1>

            <p className="text-gray-600 mb-6">
              {department.description || "No description available."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                <h2 className="text-gray-500 font-medium">Email</h2>
                <p className="text-gray-800 font-semibold">
                  {department.email}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                <h2 className="text-gray-500 font-medium">Phone</h2>
                <p className="text-gray-800 font-semibold">
                  {department.phone}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                <h2 className="text-gray-500 font-medium">
                  Total Complaints
                </h2>
                <p className="text-gray-800 font-semibold">
                  {department.totalComplaints}
                </p>
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default DepartmentProfile;