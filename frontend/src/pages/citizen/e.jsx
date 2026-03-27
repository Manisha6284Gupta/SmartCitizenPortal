// import React, { useEffect, useState } from 'react';
// import CitizenNavbar from '../../components/common/CitizenNavbar';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import { useParams } from 'react-router-dom';

// function EditCompliant() {
//   const { id } = useParams();

//   const [formData, setFormData] = useState({
//     title: "",
//     description: ""
//   });

//   const handleFetchComplaintDetail = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:3000/api/complaints/${id}`,
//         { withCredentials: true }
//       );

//       setFormData({
//         title: res.data.title,
//         description: res.data.description
//       });

//     } catch (error) {
//       toast.error("Failed to fetch complaint");
//     }
//   };

// //   const handleUpdate = async () => {
// //     try {
// //       await axios.put(
// //         `http://localhost:3000/api/complaints/${id}`,
// //         formData,
// //         { withCredentials: true }
// //       );

// //       toast.success("Complaint updated successfully");

// //     } catch (error) {
// //       toast.error("Update failed");
// //     }
// //   };


// const handleUpdate = async () => {
//   try {
//     const data = new FormData();

//     data.append("title", formData.title);
//     data.append("description", formData.description);

//     // if (formData.image) {
//     //   data.append("image", formData.image);
//     // }

//     await axios.put(
//       `http://localhost:3000/api/complaints/${id}`,
//       data,
//       {
//         withCredentials: true,
//         // headers: {
//         //   "Content-Type": "multipart/form-data"
//         // }
//       }
//     );

//     toast.success("Complaint updated successfully");

//   } catch (error) {
//     toast.error("Update failed");
//   }
// };

//   useEffect(() => {
//     if (id) {
//       handleFetchComplaintDetail();
//     }
//   }, [id]);

//   return (
  
//   <div className="min-h-screen bg-gray-100">
//     <CitizenNavbar />

//     <div className="flex justify-center items-center py-10 px-4">
//       <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">

//         {/* Heading */}
//         <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
//           Edit Complaint
//         </h1>

//         {/* Title Field */}
//         <div className="mb-5">
//           <label className="block text-gray-700 font-medium mb-2">
//             Complaint Title
//           </label>
//           <input
//             type="text"
//             placeholder="Enter complaint title"
//             value={formData.title}
//             onChange={(e) =>
//               setFormData({ ...formData, title: e.target.value })
//             }
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         {/* Description Field */}
//         <div className="mb-6">
//           <label className="block text-gray-700 font-medium mb-2">
//             Description
//           </label>
//           <textarea
//             rows="4"
//             placeholder="Enter complaint description"
//             value={formData.description}
//             onChange={(e) =>
//               setFormData({ ...formData, description: e.target.value })
//             }
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//           />
//         </div>
//          {/* <div className="mb-5">
//           <label className="block text-gray-700 font-medium mb-2">
//             Complaint Image
//           </label>
//           <input
//             type="text"
//             placeholder="Enter complaint title"
//             value={formData.image}
//             onChange={(e) =>
//               setFormData({ ...formData, title: e.target.value })
//             }
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div> */}

//         {/* Button */}
//         <button
//           onClick={handleUpdate}
//           className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
//         >
//           Update Complaint
//         </button>

//       </div>
//     </div>
//   </div>
//   );
// }

// export default EditCompliant;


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