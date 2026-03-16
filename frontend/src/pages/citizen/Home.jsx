import React from 'react';

// Single-page component implementing the Smart Citizen Complaint Portal landing page
function Home() {
  const currentYear = new Date().getFullYear();

  // Feature Detail Item Data
  const featureDetails = [
    { title: "Duplicate Detection", icon: "fa-search-plus", description: "Uses smart logic to avoid duplicate complaints." },
    { title: "Complaint Heatmap", icon: "fa-map-marker", description: "See problem hotspots on an interactive map." },
    { title: "AI-Based Routing", icon: "fa-code-branch", description: "Auto-assign to the right department." },
    { title: "Photo Verification", icon: "fa-camera", description: "Attach photos for proof and visual clarity." }
  ];

  // Process Step Data
  const processSteps = [
    { number: "1", title: "Submit Complaint", icon: "fa-pencil", description: "Fill out the report form with essential details and location." },
    { number: "2", title: "Automatic Assignment", icon: "fa-exchange", description: "The system routes your complaint to the relevant department." },
    { number: "3", title: "Track Status", icon: "fa-line-chart", description: "Monitor the progress in real-time on your dashboard." },
    { number: "4", title: "Issue Resolved", icon: "fa-check-circle", description: "The problem is fixed and you receive a confirmation." }
  ];

  return (
    <div className="font-sans text-gray-800 antialiased min-h-screen bg-gray-50">
      
      {/* 1. Header Section */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              Citizen<span className="text-blue-600">Portal</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <ul className="flex items-center gap-6">
              <li><a href="/" className="text-gray-700 hover:text-blue-600 transition font-medium">Home</a></li>
              <li><a href="/report" className="text-gray-700 hover:text-blue-600 transition font-medium">Report Issue</a></li>
              <li><a href="/track" className="text-gray-700 hover:text-blue-600 transition font-medium">Track Complaint</a></li>
              <li><a href="/about" className="text-gray-700 hover:text-blue-600 transition font-medium">About Us</a></li>
            </ul>
            <a href="/login" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition font-medium">Login</a>
          </div>
        </nav>
      </header>

      {/* 2. Hero Section with Background Image */}
<section
  className="relative bg-blue-50 py-24 md:py-32"
  style={{
    backgroundImage: "url('heroImage.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  {/* Overlay (optional) for better text readability */}
  <div className="absolute inset-0 bg-black opacity-25"></div>

  <div className="relative container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
    <div className="space-y-6 text-white">
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
        Smart Citizen Complaint Portal
      </h1>
      <p className="text-xl max-w-xl">
        Report. Track. Resolve. Your one-stop solution for a better, more efficient city.
      </p>
      <button className="bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-700 transition shadow-lg inline-flex items-center gap-2">
        <i className="fa fa-edit"></i>
        Report an Issue
      </button>
    </div>
    {/* Right side can be empty or show decorative elements */}
    <div></div>
  </div>
</section>
      {/* 3. Top Features Section */}
      <section className="bg-white py-16 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 -mt-16 relative z-10"> {/* Negative margin to overlap hero */}
            
            {/* Feature Item 1 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center text-center transition hover:shadow-2xl">
              <div className="text-5xl mb-6 text-blue-600">
                <i className="fa fa-pencil-square-o"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Easy Reporting</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Quickly report issues in your area with a simple form.</p>
            </div>

            {/* Feature Item 2 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center text-center transition hover:shadow-2xl">
              <div className="text-5xl mb-6 text-blue-600">
                <i className="fa fa-clock-o"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Real-Time Tracking</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Monitor the status of your complaints and receive updates.</p>
            </div>

            {/* Feature Item 3 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center text-center transition hover:shadow-2xl">
              <div className="text-5xl mb-6 text-blue-600">
                <i className="fa fa-bolt"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Quick Resolutions</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Get problems resolved faster with efficient routing.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Feature Details Grid Section */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-blue-600 font-semibold tracking-wider uppercase">Our Capabilities</span>
            <h2 className="text-4xl font-extrabold text-gray-950">Key Portal Features</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureDetails.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex flex-col items-start space-y-4 hover:border-blue-100 transition">
                <div className="text-4xl text-blue-600">
                  <i className={`fa ${feature.icon}`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-base leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How It Works Section */}
      <section className="bg-white py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-20 space-y-3">
            <span className="text-blue-600 font-semibold tracking-wider uppercase">Simple Workflow</span>
            <h2 className="text-4xl font-extrabold text-gray-950">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {processSteps.map((step, index) => (
              <div key={index} className="relative bg-blue-50 p-10 rounded-3xl border border-blue-100 hover:shadow-lg transition">
                <div className="absolute -top-7 -left-7 bg-blue-600 text-white font-bold text-2xl rounded-full w-14 h-14 flex items-center justify-center shadow-md">
                  {step.number}
                </div>
                <div className="text-5xl mb-6 text-center text-blue-600">
                  <i className={`fa ${step.icon}`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">{step.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed text-center">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action Section */}
      <section className="bg-blue-600 text-white py-24 px-6"
      style={{
    backgroundImage: "url('river.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}>
        <div className="container mx-auto text-center space-y-8">
          <h2 className="text-4xl font-extrabold leading-tight">Join Us in Making Our City Better!</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Be a proactive citizen. Use the Smart Citizen Complaint Portal to report issues and contribute to a cleaner, safer city.
          </p>
          <button className="bg-white text-blue-600 px-10 py-5 rounded-xl text-lg font-bold hover:bg-gray-100 transition shadow-lg inline-flex items-center gap-2">
            Get Started Now
            <i className="fa fa-arrow-right"></i>
          </button>
        </div>
      </section>

      {/* 7. Footer Section */}
      <footer className="bg-gray-950 text-gray-300 py-16 px-6">
        <div className="container mx-auto grid md:grid-cols-4 gap-12">
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-white">
                Citizen<span className="text-blue-500">Portal</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm">A direct line between citizens and city administration for faster, transparent resolutions.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/report" className="hover:text-white transition">Report Issue</a></li>
              <li><a href="/track" className="hover:text-white transition">Track Status</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2.5">
              <li><a href="/faq" className="hover:text-white transition">FAQ</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="/privacy" className="hover:text-white transition">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          &copy; {currentYear} Smart Citizen Complaint Portal. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default Home;