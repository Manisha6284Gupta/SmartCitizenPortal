

// import React, { useState, useRef } from 'react';
// import axios from 'axios'; // Make sure axios is installed
// // import Navbar from "../components/common"
// import CitizenNavbar from '../../components/common/CitizenNavbar';

// function ReportIssue() {
//   const [dropdownOpen, setDropdownOpen] = useState(false);


// const [issueDropdownOpen, setIssueDropdownOpen] = useState(false);
// // const [mediaDropdownOpen, setMediaDropdownOpen] = useState(false);

//   const [mediaType, setMediaType] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(null);
// //   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [file, setFile] = useState(null);
//   const fileInputRef = useRef(null);
//   const [location, setLocation] = useState(null); 
//   const [issueType, setIssueType] = useState('');



//   const issueTypes = [
//     'Water Problem',
//     'Electricity Issue',
//     'Road Damage',
//     'Garbage/Drainage Issue',
//     'Other'
//   ];

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   const handleOptionSelect = (type) => {
//     setMediaType(type);
//     setDropdownOpen(false);
//     if (fileInputRef.current) fileInputRef.current.click();
//   };

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     if (!selectedFile) return;
//     setFile(selectedFile);
//     setPreviewUrl(URL.createObjectURL(selectedFile));
//   };

//   const getLocation = () => {
//   if (!navigator.geolocation) {
//     alert("Geolocation is not supported by your browser");
//     return;
//   }

//   navigator.geolocation.getCurrentPosition(
//     (position) => {
//       const coords = {
//         latitude: position.coords.latitude,
//         longitude: position.coords.longitude,
//       };

//       setLocation(coords);
//       console.log(coords);
//       setLocation(coords);
//       alert("Location captured successfully");
//     },
//     (error) => {
//       console.error(error);
//       alert("Unable to retrieve location");
//     }
//   );
// };

//   const handleSubmit = async () => {

//   if (!title || !description) {
//     alert("Title and description are required");
//     return;
//   }

//   const formData = new FormData();
//   formData.append("title", title);
//   formData.append("description", description);
//   formData.append("issueType", issueType)























//   if (file) formData.append("media", file);





















  
//   if (location) {
//     formData.append("latitude", location.latitude);
//     formData.append("longitude", location.longitude);
//   }

//   try {

//     const res = await axios.post(
//       "http://localhost:3000/api/issues",
//       formData,
//       {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         withCredentials: true, // 🍪 cookie authentication
//       }
//     );

//     alert("Issue submitted successfully!");

//     setTitle("");
//     setDescription("");
//     setFile(null);
//     setPreviewUrl(null);
//     setMediaType(null);

//   } catch (err) {
//     console.error(err);
//     alert("Error submitting issue");
//   }
// };





//   return (
//     <div>
//       <CitizenNavbar/>
      
//     <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-lg bg-white space-y-4">
//       {/* Issue Type Dropdown */}


// <div className="relative">
//   <button
//     type="button"
//     onClick={() => setIssueDropdownOpen(!issueDropdownOpen)} // ✅ Use setter
//     className="w-full px-4 py-2 border rounded-md text-left bg-gray-100 hover:bg-gray-200 transition"
//   >
//     {title || 'Select Issue Type'}
//   </button>

//   {issueDropdownOpen && (
//     <div className="absolute w-full bg-white border rounded-md mt-1 shadow-lg z-10">
//       {issueTypes.map((issue) => (
//         <button
//           key={issue}
//           className="w-full text-left px-4 py-2 hover:bg-gray-100"
//           onClick={() => {
//             setTitle(issue);
//             setIssueDropdownOpen(false);
//           }}
//         >
//           {issue}
//         </button>
//       ))}
//     </div>
//   )}
// </div>

// <div className="space-y-2">
//   {/* Formatting & Voice Buttons */}
//   <div className="flex space-x-2 mb-2">
//     <button
//       type="button"
//       onClick={() => document.execCommand('bold', false, null)}
//       className="px-2 py-1 bg-gray-200 rounded"
//     >
//       B
//     </button>
//     <button
//       type="button"
//       onClick={() => document.execCommand('italic', false, null)}
//       className="px-2 py-1 bg-gray-200 rounded"
//     >
//       I
//     </button>
//     <button
//       type="button"
//       onClick={() => document.execCommand('underline', false, null)}
//       className="px-2 py-1 bg-gray-200 rounded"
//     >
//       U
//     </button>
//     <button
//       type="button"
//       onClick={() => {
//         if (!('webkitSpeechRecognition' in window)) {
//           alert('Your browser does not support voice input.');
//           return;
//         }
//         const recognition = new window.webkitSpeechRecognition();
//         recognition.lang = 'en-IN';
//         recognition.interimResults = false;
//         recognition.maxAlternatives = 1;
//         recognition.onresult = (event) => {
//           setDescription((prev) => prev + ' ' + event.results[0][0].transcript);
//         };
//         recognition.onerror = (event) => console.error(event.error);
//         recognition.start();
//       }}
//       className="px-2 py-1 bg-blue-500 text-white rounded"
//     >
//       🎤 Voice
//     </button>
//   </div>

//   {/* Editable Description Box */}
//   <div
//     contentEditable
//     onInput={(e) => setDescription(e.currentTarget.innerHTML)}
//     className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
//     dangerouslySetInnerHTML={{ __html: description }}
//     placeholder="Description"
//   ></div>
// </div>





//       {/* Dropdown */}
//       <div className="relative inline-block w-full text-left">
//         <button
//           type="button"
//           onClick={toggleDropdown}
//           className="w-full px-4 py-2 bg-gray-500 text-white rounded-full hover:bg-gray-600 transition"
//         >
//           Add Media
//         </button>

//         {dropdownOpen && (
//           <div className="absolute mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
//             <div className="py-1">
//               <button
//                 onClick={() => handleOptionSelect('device')}
//                 className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
//               >
//                 Select from Device
//               </button>
//               <button
//                 onClick={() => handleOptionSelect('camera')}
//                 className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
//               >
//                 Capture Photo
//               </button>
//               <button
//                 onClick={() => handleOptionSelect('video')}
//                 className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
//               >
//                 Record Video
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Hidden file input */}
//       {mediaType && (
//         <input
//           ref={fileInputRef}
//           type="file"
//           accept={
//             mediaType === 'device' ? 'image/*' :
//             mediaType === 'camera' ? 'image/*' :
//             'video/*'
//           }
//           capture={mediaType === 'camera' || mediaType === 'video' ? 'environment' : undefined}
//           className="hidden"
//           onChange={handleFileChange}
//         />
//       )}

//       {/* Preview */}
//       {previewUrl && mediaType !== 'video' && (
//         <img src={previewUrl} alt="preview" className="max-h-64 rounded-md" />
//       )}
//       {previewUrl && mediaType === 'video' && (
//         <video src={previewUrl} controls className="max-h-64 rounded-md" />
//       )}
//       {/* Location Button */}
// <button
//   type="button"
//   onClick={getLocation}
//   className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
// >
// 📍 Use My Current Location
// </button>
// {location && (
//   <iframe
//     title="map"
//     width="100%"
//     height="200"
//     className="rounded-md"
//     src={`https://maps.google.com/maps?q=${location.latitude},${location.longitude}&z=15&output=embed`}
//   ></iframe>
// )}

//       {/* Submit button */}
//       <button
//         onClick={handleSubmit}
//         className="w-full px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
//       >
//         Submit
//       </button>
//     </div>
//     </div>
//   );
// }

// export default ReportIssue;


 


import React, { useState, useRef } from "react";
import axios from "axios";
import CitizenNavbar from "../../components/common/CitizenNavbar";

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

  const fileInputRef = useRef(null);

  const issueTypes = [
    "Water Problem",
    "Electricity Issue",
    "Road Damage",
    "Garbage/Drainage Issue",
    "Other",
  ];

  // ---------- Dropdown Handlers ----------
  const toggleIssueDropdown = () => setIssueDropdownOpen(!issueDropdownOpen);
  const toggleMediaDropdown = () => setMediaDropdownOpen(!mediaDropdownOpen);

  const handleIssueSelect = (issue) => {
    setIssueType(issue);
    setIssueDropdownOpen(false);
  };

  const handleMediaSelect = (type) => {
    setMediaType(type);
    setMediaDropdownOpen(false);
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  };

  // ---------- Location ----------
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setLocation(coords);
        alert("Location captured successfully!");
      },
      (err) => {
        console.error(err);
        alert("Unable to get location");
      }
    );
  };

  // ---------- Submit ----------
  const handleSubmit = async () => {
    if (!title || !description || !issueType) {
      alert("Title, description, and issue type are required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("issueType", issueType);

    if (file) formData.append("media", file);
    if (location) {
      formData.append("latitude", location.latitude);
      formData.append("longitude", location.longitude);
    }

    try {
      const res = await axios.post("http://localhost:3000/api/complaints", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      alert("Issue submitted successfully!");

      // Reset form
      setTitle("");
      setDescription("");
      setIssueType("");
      setFile(null);
      setPreviewUrl(null);
      setMediaType(null);
      setLocation(null);
    } catch (err) {
      console.error(err.response || err);
      alert(err.response?.data?.message || "Error submitting issue");
    }
  };

  return (
    <div>
      <CitizenNavbar />

      <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-lg bg-white space-y-4">
        {/* Title Input */}
        <input
          type="text"
          placeholder="Enter Issue Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded-md"
        />

        {/* Issue Type Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={toggleIssueDropdown}
            className="w-full px-4 py-2 border rounded-md text-left bg-gray-100 hover:bg-gray-200"
          >
            {issueType || "Select Issue Type"}
          </button>

          {issueDropdownOpen && (
            <div className="absolute w-full bg-white border rounded-md mt-1 shadow-lg z-10">
              {issueTypes.map((issue) => (
                <button
                  key={issue}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  onClick={() => handleIssueSelect(issue)}
                >
                  {issue}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Description with Voice Input */}
        <div className="space-y-2">
          <div className="flex space-x-2 mb-2">
            <button
              type="button"
              onClick={() => document.execCommand("bold")}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              B
            </button>
            <button
              type="button"
              onClick={() => document.execCommand("italic")}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              I
            </button>
            <button
              type="button"
              onClick={() => document.execCommand("underline")}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              U
            </button>
            <button
              type="button"
              onClick={() => {
                if (!("webkitSpeechRecognition" in window)) {
                  alert("Your browser does not support voice input.");
                  return;
                }
                const recognition = new window.webkitSpeechRecognition();
                recognition.lang = "en-IN";
                recognition.interimResults = false;
                recognition.maxAlternatives = 1;
                recognition.onresult = (event) =>
                  setDescription((prev) => prev + " " + event.results[0][0].transcript);
                recognition.onerror = (event) => console.error(event.error);
                recognition.start();
              }}
              className="px-2 py-1 bg-blue-500 text-white rounded"
            >
              🎤 Voice
            </button>
          </div>

          <div
            contentEditable
            onInput={(e) => setDescription(e.currentTarget.innerHTML)}
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
            dangerouslySetInnerHTML={{ __html: description }}
            placeholder="Description"
          ></div>
        </div>

        {/* Media Upload */}
        <div className="relative inline-block w-full text-left">
          <button
            type="button"
            onClick={toggleMediaDropdown}
            className="w-full px-4 py-2 bg-gray-500 text-white rounded-full hover:bg-gray-600"
          >
            Add Media
          </button>

          {mediaDropdownOpen && (
            <div className="absolute mt-2 w-full rounded-md shadow-lg bg-white z-10">
              <button
                onClick={() => handleMediaSelect("device")}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Select from Device
              </button>
              <button
                onClick={() => handleMediaSelect("camera")}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Capture Photo
              </button>
              <button
                onClick={() => handleMediaSelect("video")}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Record Video
              </button>
            </div>
          )}
        </div>

        {mediaType && (
          <input
            ref={fileInputRef}
            type="file"
            accept={
              mediaType === "video" ? "video/*" : "image/*"
            }
            capture={mediaType === "camera" || mediaType === "video" ? "environment" : undefined}
            className="hidden"
            onChange={handleFileChange}
          />
        )}

        {previewUrl && mediaType !== "video" && (
          <img src={previewUrl} alt="preview" className="max-h-64 rounded-md" />
        )}
        {previewUrl && mediaType === "video" && (
          <video src={previewUrl} controls className="max-h-64 rounded-md" />
        )}

        {/* Location */}
        <button
          type="button"
          onClick={getLocation}
          className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          📍 Use My Current Location
        </button>

        {location && (
          <iframe
            title="map"
            width="100%"
            height="200"
            className="rounded-md"
            src={`https://maps.google.com/maps?q=${location.latitude},${location.longitude}&z=15&output=embed`}
          ></iframe>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default ReportIssue;

