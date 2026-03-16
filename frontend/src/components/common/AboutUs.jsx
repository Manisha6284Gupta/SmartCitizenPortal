import React from "react";

function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
          About Smart Citizen Portal
        </h1>

        {/* Description */}
        <p className="text-gray-700 text-lg text-center mb-10">
          Smart Citizen Portal is a platform designed to bridge the gap between
          citizens and government departments. It allows citizens to report
          issues such as road damage, garbage problems, water supply issues,
          and other public concerns directly to the responsible authorities.
        </p>

        {/* Sections */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Mission */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-500 mb-3">
              Our Mission
            </h2>
            <p className="text-gray-600">
              To empower citizens by providing a transparent and efficient
              platform to report public issues and track their resolution.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-500 mb-3">
              Our Vision
            </h2>
            <p className="text-gray-600">
              To build smarter cities by encouraging citizen participation
              and improving communication between government departments
              and the public.
            </p>
          </div>

          {/* Features */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-500 mb-3">
              Key Features
            </h2>
            <ul className="text-gray-600 list-disc list-inside">
              <li>Easy issue reporting</li>
              <li>Image & video upload</li>
              <li>Issue tracking system</li>
              <li>Department assignment</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AboutUs;