


// // import React, { useState, useRef } from "react";
// // import axios from "axios";
// // import CitizenNavbar from "../../components/common/CitizenNavbar";
// // import toast from "react-hot-toast";

// // function ReportIssue() {
// //   const [issueDropdownOpen, setIssueDropdownOpen] = useState(false);
// //   const [mediaDropdownOpen, setMediaDropdownOpen] = useState(false);

// //   const [title, setTitle] = useState("");
// //   const [description, setDescription] = useState("");
// //   const [issueType, setIssueType] = useState("");
// //   const [file, setFile] = useState(null);
// //   const [mediaType, setMediaType] = useState(null);
// //   const [previewUrl, setPreviewUrl] = useState(null);
// //   const [location, setLocation] = useState(null);

// //   const fileInputRef = useRef(null);

// //   const issueTypes = [
// //     "Water Problem",
// //     "Electricity Issue",
// //     "Road Damage",
// //     "Garbage/Drainage Issue",
// //     "Other",
// //   ];

// //   // ---------- Dropdown Handlers ----------
// //   const toggleIssueDropdown = () => setIssueDropdownOpen(!issueDropdownOpen);
// //   const toggleMediaDropdown = () => setMediaDropdownOpen(!mediaDropdownOpen);

// //   const handleIssueSelect = (issue) => {
// //     setIssueType(issue);
// //     setIssueDropdownOpen(false);
// //   };

// //   const handleMediaSelect = (type) => {
// //     setMediaType(type);
// //     setMediaDropdownOpen(false);
// //     if (fileInputRef.current) fileInputRef.current.click();
// //   };

// //   const handleFileChange = (e) => {
// //     const selectedFile = e.target.files[0];
// //     if (!selectedFile) return;
// //     setFile(selectedFile);
// //     setPreviewUrl(URL.createObjectURL(selectedFile));
// //   };

// //   // ---------- Location ----------
// //   const getLocation = () => {
// //     if (!navigator.geolocation) {
// //       toast.error("Geolocation not supported by your browser");
// //       // alert("Geolocation not supported by your browser");
// //       return;
// //     }

// //     navigator.geolocation.getCurrentPosition(
// //       (position) => {
// //         const coords = {
// //           latitude: position.coords.latitude,
// //           longitude: position.coords.longitude,
// //         };
// //         setLocation(coords);
// //         toast.success("Location captured successfully");
// //         // alert("Location captured successfully!");
// //       },
// //       (err) => {
// //         console.error(err);
// //         toast("Unable to get location");
// //         // alert("Unable to get location");
// //       }
// //     );
// //   };

// //   // ---------- Submit ----------
// //   const handleSubmit = async () => {
// //     if (!title || !description || !issueType) {
// //       toast.error("Title, descriptionm, and issue type are required");
// //       // alert("Title, description, and issue type are required");
// //       return;
// //     }

// //     const formData = new FormData();
// //     formData.append("title", title);
// //     formData.append("description", description);
// //     formData.append("issueType", issueType);

// //     if (file) formData.append("file", file);
// //     if (location) {
// //       formData.append("latitude", location.latitude);
// //       formData.append("longitude", location.longitude);
// //     }

// //     try {
// //       const res = await axios.post("http://localhost:3000/api/complaints", formData, {
// //         headers: {
// //           "Content-Type": "multipart/form-data",
// //         },
// //         withCredentials: true,
// //       });

// //       toast.success("Complaint submitted successfully");
// //       // alert("Issue submitted successfully!");

// //       // Reset form
// //       setTitle("");
// //       setDescription("");
// //       setIssueType("");
// //       setFile(null);
// //       setPreviewUrl(null);
// //       setMediaType(null);
// //       setLocation(null);
// //     } catch (err) {
// //       console.error(err.response || err);
// //       toast.error(err.response?.data?.message || "Error submitting complaint");
// //       // alert(err.response?.data?.message || "Error submitting issue");
// //     }
// //   };

// //   return (
// //     <div>
// //       <CitizenNavbar />

// //       <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-lg bg-white space-y-4">
// //         {/* Title Input */}
// //         <input
// //           type="text"
// //           placeholder="Enter Issue Title"
// //           value={title}
// //           onChange={(e) => setTitle(e.target.value)}
// //           className="w-full p-2 border rounded-md"
// //         />

// //         {/* Issue Type Dropdown */}
// //         <div className="relative">
// //           <button
// //             type="button"
// //             onClick={toggleIssueDropdown}
// //             className="w-full px-4 py-2 border rounded-md text-left bg-gray-100 hover:bg-gray-200"
// //           >
// //             {issueType || "Select Issue Type"}
// //           </button>

// //           {issueDropdownOpen && (
// //             <div className="absolute w-full bg-white border rounded-md mt-1 shadow-lg z-10">
// //               {issueTypes.map((issue) => (
// //                 <button
// //                   key={issue}
// //                   className="w-full text-left px-4 py-2 hover:bg-gray-100"
// //                   onClick={() => handleIssueSelect(issue)}
// //                 >
// //                   {issue}
// //                 </button>
// //               ))}
// //             </div>
// //           )}
// //         </div>

// //         {/* Description with Voice Input */}
// //         <div className="space-y-2">
// //           <div className="flex space-x-2 mb-2">
// //             <button
// //               type="button"
// //               onClick={() => document.execCommand("bold")}
// //               className="px-2 py-1 bg-gray-200 rounded"
// //             >
// //               B
// //             </button>
// //             <button
// //               type="button"
// //               onClick={() => document.execCommand("italic")}
// //               className="px-2 py-1 bg-gray-200 rounded"
// //             >
// //               I
// //             </button>
// //             <button
// //               type="button"
// //               onClick={() => document.execCommand("underline")}
// //               className="px-2 py-1 bg-gray-200 rounded"
// //             >
// //               U
// //             </button>
// //             <button
// //               type="button"
// //               onClick={() => {
// //                 if (!("webkitSpeechRecognition" in window)) {
// //                   // alert("Your browser does not support voice input.");
// //                   toast.error("Your browser does not support voice input.");
// //                   return;
// //                 }
// //                 const recognition = new window.webkitSpeechRecognition();
// //                 recognition.lang = "en-IN";
// //                 recognition.interimResults = false;
// //                 recognition.maxAlternatives = 1;
// //                 recognition.onresult = (event) =>
// //                   setDescription((prev) => prev + " " + event.results[0][0].transcript);
// //                 recognition.onerror = (event) => console.error(event.error);
// //                 recognition.start();
// //               }}
// //               className="px-2 py-1 bg-blue-500 text-white rounded"
// //             >
// //               🎤 Voice
// //             </button>
// //           </div>

// //           <div
// //             contentEditable
// //             onInput={(e) => setDescription(e.currentTarget.innerHTML)}
// //             className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
// //             // dangerouslySetInnerHTML={{ __html: description }}
// //             placeholder="Description"
// //           ></div>
// //         </div>

// //         {/* Media Upload */}
// //         <div className="relative inline-block w-full text-left">
// //           <button
// //             type="button"
// //             onClick={toggleMediaDropdown}
// //             className="w-full px-4 py-2 bg-gray-500 text-white rounded-full hover:bg-gray-600"
// //           >
// //             Add Media
// //           </button>

// //           {mediaDropdownOpen && (
// //             <div className="absolute mt-2 w-full rounded-md shadow-lg bg-white z-10">
// //               <button
// //                 onClick={() => handleMediaSelect("device")}
// //                 className="w-full text-left px-4 py-2 hover:bg-gray-100"
// //               >
// //                 Select from Device
// //               </button>
// //               <button
// //                 onClick={() => handleMediaSelect("camera")}
// //                 className="w-full text-left px-4 py-2 hover:bg-gray-100"
// //               >
// //                 Capture Photo
// //               </button>
// //               <button
// //                 onClick={() => handleMediaSelect("video")}
// //                 className="w-full text-left px-4 py-2 hover:bg-gray-100"
// //               >
// //                 Record Video
// //               </button>
// //             </div>
// //           )}
// //         </div>

// //         {mediaType && (
// //           <input
// //             ref={fileInputRef}
// //             type="file"
// //             accept={
// //               mediaType === "video" ? "video/*" : "image/*"
// //             }
// //             capture={mediaType === "camera" || mediaType === "video" ? "environment" : undefined}
// //             className="hidden"
// //             onChange={handleFileChange}
// //           />
// //         )}

// //         {previewUrl && mediaType !== "video" && (
// //           <img src={previewUrl} alt="preview" className="max-h-64 rounded-md" />
// //         )}
// //         {previewUrl && mediaType === "video" && (
// //           <video src={previewUrl} controls className="max-h-64 rounded-md" />
// //         )}

// //         {/* Location */}
// //         <button
// //           type="button"
// //           onClick={getLocation}
// //           className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
// //         >
// //           📍 Use My Current Location
// //         </button>

// //         {location && (
// //           <iframe
// //             title="map"
// //             width="100%"
// //             height="200"
// //             className="rounded-md"
// //             src={`https://maps.google.com/maps?q=${location.latitude},${location.longitude}&z=15&output=embed`}
// //           ></iframe>
// //         )}

// //         {/* Submit */}
// //         <button
// //           onClick={handleSubmit}
// //           className="w-full px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
// //         >
// //           Submit
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // export default ReportIssue;



// import React, { useState, useRef, useEffect } from "react";
// import axios from "axios";
// import CitizenNavbar from "../../components/common/CitizenNavbar";
// import toast from "react-hot-toast";
// import {createComplaint} from "../../services/complaintService"

// function ReportIssue() {
//   const [issueDropdownOpen, setIssueDropdownOpen] = useState(false);
//   const [mediaDropdownOpen, setMediaDropdownOpen] = useState(false);

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [issueType, setIssueType] = useState("");
//   const [file, setFile] = useState(null);
//   const [mediaType, setMediaType] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(null);
//   const [location, setLocation] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const fileInputRef = useRef(null);

//   const issueTypes = [
//     "Water Problem",
//     "Electricity Issue",
//     "Road Damage",
//     "Garbage/Drainage Issue",
//     "Other",
//   ];

//   // 🔹 Cleanup preview URL (IMPORTANT)
//   useEffect(() => {
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, [previewUrl]);

//   // ---------- Dropdown ----------
//   const handleIssueSelect = (issue) => {
//     setIssueType(issue);
//     setIssueDropdownOpen(false);
//   };

//   const handleMediaSelect = (type) => {
//     setMediaType(type);
//     setMediaDropdownOpen(false);
//     fileInputRef.current?.click();
//   };

//   // ---------- File Handling ----------
//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     if (!selectedFile) return;

//     // 🔥 File validation
//     if (selectedFile.size > 5 * 1024 * 1024) {
//       return toast.error("File size must be less than 5MB");
//     }

//     setFile(selectedFile);
//     setPreviewUrl(URL.createObjectURL(selectedFile));
//   };

//   // ---------- Location ----------
//   const getLocation = () => {
//     if (!navigator.geolocation) {
//       return toast.error("Geolocation not supported");
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setLocation({
//           latitude: position.coords.latitude,
//           longitude: position.coords.longitude,
//         });
//         toast.success("Location captured");
//       },
//       () => toast.error("Unable to fetch location")
//     );
//   };

//   // ---------- Submit ----------
//   const handleSubmit = async () => {
//     if (!title.trim() || !description.trim() || !issueType) {
//       return toast.error("All fields are required");
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();
//       formData.append("title", title.trim());
//       formData.append("description", description.trim());
//       formData.append("issueType", issueType);

//       if (file) formData.append("file", file);
//       if (location) {
//         formData.append("latitude", location.latitude);
//         formData.append("longitude", location.longitude);
//       }

//       // await axios.post(
//       //   "/api/complaints",
//       //   formData,
//       //   { withCredentials: true }
//       );

//       toast.success("Complaint submitted successfully");

//       // 🔹 Reset
//       setTitle("");
//       setDescription("");
//       setIssueType("");
//       setFile(null);
//       setPreviewUrl(null);
//       setMediaType(null);
//       setLocation(null);

//     } catch (err) {
//       toast.error(err.response?.data?.message || "Submission failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <CitizenNavbar />

//       <div className="max-w-md mx-auto mt-10 p-6 border rounded-xl shadow-lg bg-white space-y-4">

//         {/* Title */}
//         <input
//           type="text"
//           placeholder="Enter Issue Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
//         />

//         {/* Issue Type */}
//         <div className="relative">
//           <button
//             onClick={() => setIssueDropdownOpen(!issueDropdownOpen)}
//             className="w-full px-4 py-2 border rounded-lg text-left bg-gray-100"
//           >
//             {issueType || "Select Issue Type"}
//           </button>

//           {issueDropdownOpen && (
//             <div className="absolute w-full bg-white border rounded-lg mt-1 shadow z-10">
//               {issueTypes.map((issue) => (
//                 <button
//                   key={issue}
//                   onClick={() => handleIssueSelect(issue)}
//                   className="w-full text-left px-4 py-2 hover:bg-gray-100"
//                 >
//                   {issue}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Description */}
//         <textarea
//           rows="4"
//           placeholder="Describe your issue..."
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
//         />

//         {/* Voice Input */}
//         <button
//           onClick={() => {
//             if (!("webkitSpeechRecognition" in window)) {
//               return toast.error("Voice not supported");
//             }
//             const recognition = new window.webkitSpeechRecognition();
//             recognition.lang = "en-IN";
//             recognition.onresult = (e) =>
//               setDescription((prev) => prev + " " + e.results[0][0].transcript);
//             recognition.start();
//           }}
//           className="px-3 py-1 bg-blue-500 text-white rounded"
//         >
//           🎤 Voice Input
//         </button>

//         {/* Media */}
//         <button
//           onClick={() => setMediaDropdownOpen(!mediaDropdownOpen)}
//           className="w-full px-4 py-2 bg-gray-500 text-white rounded-lg"
//         >
//           Add Media
//         </button>

//         {mediaDropdownOpen && (
//           <div className="bg-white border rounded-lg shadow">
//             <button onClick={() => handleMediaSelect("device")} className="block w-full p-2 hover:bg-gray-100">
//               Device
//             </button>
//             <button onClick={() => handleMediaSelect("camera")} className="block w-full p-2 hover:bg-gray-100">
//               Camera
//             </button>
//             <button onClick={() => handleMediaSelect("video")} className="block w-full p-2 hover:bg-gray-100">
//               Video
//             </button>
//           </div>
//         )}

//         <input
//           ref={fileInputRef}
//           type="file"
//           className="hidden"
//           onChange={handleFileChange}
//         />

//         {previewUrl && (
//           mediaType === "video" ? (
//             <video src={previewUrl} controls className="max-h-60 rounded" />
//           ) : (
//             <img src={previewUrl} alt="preview" className="max-h-60 rounded" />
//           )
//         )}

//         {/* Location */}
//         <button
//           onClick={getLocation}
//           className="w-full px-4 py-2 bg-green-600 text-white rounded-lg"
//         >
//           📍 Use My Location
//         </button>

//         {location && (
//           <iframe
//             title="map"
//             width="100%"
//             height="200"
//             className="rounded"
//             src={`https://maps.google.com/maps?q=${location.latitude},${location.longitude}&z=15&output=embed`}
//           />
//         )}

//         {/* Submit */}
//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
//         >
//           {loading ? "Submitting..." : "Submit Complaint"}
//         </button>

//       </div>
//     </div>
//   );
// }

// export default ReportIssue;

import React, { useState, useRef, useEffect } from "react";
import CitizenNavbar from "../../components/common/CitizenNavbar";
import toast, { Toaster } from "react-hot-toast";
import { createComplaint } from "../../services/complaintService";

function ReportIssue() {
  const [issueDropdownOpen, setIssueDropdownOpen] = useState(false);
  const [mediaDropdownOpen, setMediaDropdownOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [issueType, setIssueType] = useState("");
  const [file, setFile] = useState(null);
  const [mediaType, setMediaType] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const issueTypes = [
    "Water Problem",
    "Electricity Issue",
    "Road Damage",
    "Garbage/Drainage Issue",
    "Other",
  ];

  // 🔹 Cleanup preview URL
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // ---------- Dropdown handlers ----------
  const handleIssueSelect = (issue) => {
    setIssueType(issue);
    setIssueDropdownOpen(false);
  };

  const handleMediaSelect = (type) => {
    setMediaType(type);
    setMediaDropdownOpen(false);
    fileInputRef.current?.click();
  };

  // ---------- File Handling ----------
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.size > 5 * 1024 * 1024) {
      return toast.error("File size must be less than 5MB");
    }

    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  };

  // ---------- Location ----------
  const getLocation = () => {
    if (!navigator.geolocation) return toast.error("Geolocation not supported");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        toast.success("Location captured");
      },
      () => toast.error("Unable to fetch location")
    );
  };

  // ---------- Submit ----------
  const handleSubmit = async () => {
    if (!title.trim() || !description.trim() || !issueType) {
      return toast.error("All fields are required");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("issueType", issueType);

      if (file) formData.append("file", file);
      if (location) {
        formData.append("latitude", location.latitude);
        formData.append("longitude", location.longitude);
      }

      // ✅ Use service function
      await createComplaint(formData);

      toast.success("Complaint submitted successfully");

      // Reset form
      setTitle("");
      setDescription("");
      setIssueType("");
      setFile(null);
      setPreviewUrl(null);
      setMediaType(null);
      setLocation(null);

    } catch (err) {
      toast.error(err.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <CitizenNavbar />
      <Toaster position="top-right" />

      <div className="max-w-md mx-auto mt-10 p-6 border rounded-xl shadow-lg bg-white space-y-4">

        {/* Title */}
        <input
          type="text"
          placeholder="Enter Issue Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />

        {/* Issue Type */}
        <div className="relative">
          <button
            onClick={() => setIssueDropdownOpen(!issueDropdownOpen)}
            className="w-full px-4 py-2 border rounded-lg text-left bg-gray-100"
          >
            {issueType || "Select Issue Type"}
          </button>
          {issueDropdownOpen && (
            <div className="absolute w-full bg-white border rounded-lg mt-1 shadow z-10">
              {issueTypes.map((issue) => (
                <button
                  key={issue}
                  onClick={() => handleIssueSelect(issue)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  {issue}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Description */}
        <textarea
          rows="4"
          placeholder="Describe your issue..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />

        {/* Voice Input */}
        <button
          onClick={() => {
            if (!("webkitSpeechRecognition" in window)) {
              return toast.error("Voice not supported");
            }
            const recognition = new window.webkitSpeechRecognition();
            recognition.lang = "en-IN";
            recognition.onresult = (e) =>
              setDescription((prev) => prev + " " + e.results[0][0].transcript);
            recognition.start();
          }}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          🎤 Voice Input
        </button>

        {/* Media */}
        <button
          onClick={() => setMediaDropdownOpen(!mediaDropdownOpen)}
          className="w-full px-4 py-2 bg-gray-500 text-white rounded-lg"
        >
          Add Media
        </button>

        {mediaDropdownOpen && (
          <div className="bg-white border rounded-lg shadow">
            <button onClick={() => handleMediaSelect("device")} className="block w-full p-2 hover:bg-gray-100">Device</button>
            <button onClick={() => handleMediaSelect("camera")} className="block w-full p-2 hover:bg-gray-100">Camera</button>
            <button onClick={() => handleMediaSelect("video")} className="block w-full p-2 hover:bg-gray-100">Video</button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />

        {previewUrl && (
          mediaType === "video" ? (
            <video src={previewUrl} controls className="max-h-60 rounded" />
          ) : (
            <img src={previewUrl} alt="preview" className="max-h-60 rounded" />
          )
        )}

        {/* Location */}
        <button
          onClick={getLocation}
          className="w-full px-4 py-2 bg-green-600 text-white rounded-lg"
        >
          📍 Use My Location
        </button>

        {location && (
          <iframe
            title="map"
            width="100%"
            height="200"
            className="rounded"
            src={`https://maps.google.com/maps?q=${location.latitude},${location.longitude}&z=15&output=embed`}
          />
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Complaint"}
        </button>

      </div>
    </div>
  );
}

export default ReportIssue;

