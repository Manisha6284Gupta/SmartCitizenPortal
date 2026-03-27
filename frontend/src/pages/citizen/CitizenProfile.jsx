// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import CitizenNavbar from "../../components/common/CitizenNavbar";

// function CitizenProfile() {

//   const [user, setUser] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   // Fetch profile from backend using cookie
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {

//         const res = await axios.get(
//           "http://localhost:3000/api/auth/citizen-profile",
//           {
//             withCredentials: true
//           }
//         );

//         setUser(res.data.user);

//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchProfile();
//   }, []);

//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {

//       const res = await axios.put(
//         "http://localhost:3000/api/update-citizen-profile",
//         user,
//         {
//           withCredentials: true
//         }
//       );

//       setUser(res.data.user);
//       setMessage("✅ Profile updated successfully!");

//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       setMessage("❌ Failed to update profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">

//       <CitizenNavbar />

//       <div className="flex justify-center p-6">

//         <div className="bg-white shadow-xl rounded-xl w-full max-w-3xl">

//           {/* Profile Header */}
//           <div className="bg-blue-600 text-white rounded-t-xl p-6 text-center">

//             <div className="flex justify-center mb-3">
//               <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center text-blue-600 text-3xl font-bold">
//                 {user.name ? user.name.charAt(0).toUpperCase() : "U"}
//               </div>
//             </div>

//             <h2 className="text-2xl font-semibold">{user.name || "Citizen"}</h2>
//             <p className="text-sm opacity-90">{user.email}</p>

//           </div>

//           {/* Profile Form */}
//           <div className="p-6">

//             <h3 className="text-xl font-semibold mb-4 text-gray-700">
//               Edit Profile
//             </h3>

//             {message && (
//               <div className="mb-4 text-center text-green-600 font-medium">
//                 {message}
//               </div>
//             )}

//             <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">

//               <div>
//                 <label className="text-gray-700 font-medium">Full Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={user.name}
//                   onChange={handleChange}
//                   className="w-full mt-1 p-3 border rounded focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="text-gray-700 font-medium">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={user.email}
//                   readOnly
//                   className="w-full mt-1 p-3 border rounded bg-gray-100"
//                 />
//               </div>

//               <div>
//                 <label className="text-gray-700 font-medium">Phone</label>
//                 <input
//                   type="text"
//                   name="phone"
//                   value={user.phone}
//                   onChange={handleChange}
//                   className="w-full mt-1 p-3 border rounded focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="text-gray-700 font-medium">Address</label>
//                 <input
//                   type="text"
//                   name="address"
//                   value={user.address}
//                   onChange={handleChange}
//                   className="w-full mt-1 p-3 border rounded focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div className="md:col-span-2 mt-4">

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
//                 >
//                   {loading ? "Updating..." : "Update Profile"}
//                 </button>

//               </div>

//             </form>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default CitizenProfile;



import React, { useEffect, useState } from "react";
import axios from "axios";
import CitizenNavbar from "../../components/common/CitizenNavbar";

function CitizenProfile() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch profile from backend using cookie
  useEffect(() => {
    const fetchProfile = async () => {
      try {

        const res = await axios.get(
          "http://localhost:3000/api/auth/citizen-profile",
          {
            withCredentials: true
          }
        );

        setUser(res.data.user);

      } catch (error) {
        console.error(error);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {

      const res = await axios.put(
        "http://localhost:3000/api/auth/update-citizen-profile",
        user,
        {
          withCredentials: true
        }
      );

      setUser(res.data.user);
      setMessage("✅ Profile updated successfully!");

    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage("❌ Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <CitizenNavbar />

      <div className="flex justify-center p-6">

        <div className="bg-white shadow-xl rounded-xl w-full max-w-3xl">

          {/* Profile Header */}
          <div className="bg-blue-600 text-white rounded-t-xl p-6 text-center">

            <div className="flex justify-center mb-3">
              <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center text-blue-600 text-3xl font-bold">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
            </div>

            <h2 className="text-2xl font-semibold">{user.name || "Citizen"}</h2>
            <p className="text-sm opacity-90">{user.email}</p>

          </div>

          {/* Profile Form */}
          <div className="p-6">

            <h3 className="text-xl font-semibold mb-4 text-gray-700">
              Edit Profile
            </h3>

            {message && (
              <div className="mb-4 text-center text-green-600 font-medium">
                {message}
              </div>
            )}

            <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="text-gray-700 font-medium">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-gray-700 font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  readOnly
                  className="w-full mt-1 p-3 border rounded bg-gray-100"
                />
              </div>

              <div>
                <label className="text-gray-700 font-medium">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={user.phone}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-gray-700 font-medium">Address</label>
                <input
                  type="text"
                  name="address"
                  value={user.address}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="md:col-span-2 mt-4">

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  {loading ? "Updating..." : "Update Profile"}
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CitizenProfile;