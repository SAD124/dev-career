import { useState } from "react";
import {
  Users,
  Code,
  TrendingUp,
  DollarSign,
  Heart,
} from "lucide-react";

export default function DevzoneCareers() {
  const [activeTab, setActiveTab] = useState('employee');
  const [formData, setFormData] = useState({
    position: "Web Developer",
    fullName: "",
    phoneNumber: "",
    cv: null,
    linkedinProfile: "",
});

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(
      "Application submitted successfully! We'll get back to you within 24-48 hours."
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, cv: file });
    }
  };

  const handleApplyClick = (type) => {
  setActiveTab(type);

  setTimeout(() => {
    document
      .getElementById('application-form')
      ?.scrollIntoView({ behavior: 'smooth' });
  }, 100);
};


  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* Header */}
      <header className="bg-transparent absolute top-0 left-0 right-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-white" />
            </div>
            <span className="text-4xl font-bold text-white">Devzone</span>
          </div>
          <div className="hidden md:flex space-x-8 justify-center items-center">
            <a href="#" className="text-white text-xl font-semibold hover:text-blue-600">
              Home
            </a>
            <a href="#" className="text-white text-xl font-semibold hover:text-blue-600">
              About Us
            </a>
            <a href="#" className="text-white text-xl font-semibold hover:text-blue-600">
              Services
            </a>
            <button className="bg-orange-500 text-white text-xl font-semibold px-4 py-2 rounded-lg hover:bg-orange-600 transition ml-6">
              Contact
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section with Background Image */}
      <section className="relative text-white py-20 overflow-hidden h-120">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="Images/Cover.jfif"
            alt="Team working together"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#202f44]/90 via-[#202f44]/60 to-[#6e5f58]/90" />
        </div>

        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] bg-repeat"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 mt-20">
          <h1 className="text-4xl md:text-7xl font-bold mb-4">
            Start Your Career at Devzone
          </h1>
          <p className="text-3xl text-blue-100 mb-8">
            Join our team of innovators and help shape the
            <br />
            future of web technology. Let's bring ideas to life.
          </p>
        </div>
      </section>

      {/* Team Image Section with Background */}
      <section className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white  rounded-2xl shadow-2xl overflow-hidden">
          <div className="relative h-150 p-8 text-white text-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src="/Images/Buildpic.jpg"
                alt="Team collaboration"
                className="w-full h-full object-cover opacity-100 border-8 border-white rounded-2xl"
              />
              <div className="absolute inset-x-2 bottom-2 h-1/2 bg-gradient-to-t from-[#202f44]/95 via-[#202f44]/95 to-transparent" />
            </div>

            <h2 className="text-6xl font-bold mt-90 relative z-10 mb-10">
              Build Your Career with Devzone!
            </h2>
            <p className="text-blue-100 text-3xl relative z-10">
              Join our talented team of web developers and interns,
              <br />
              and help shape the future of digital technology.
            </p>
          </div>
        </div>
      </section>

      

      <section className="max-w-7xl mx-auto px-4 py-16">
  <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
    We Are Hiring!
  </h2>

  <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

    {/* Web Developer Card */}
  <div
  className="relative h-150 rounded-xl bg-[url('/Images/developer.png')] bg-cover bg-center shadow-lg hover:shadow-xl transition">
  {/* Apply Button */}
  <button
  onClick={() => handleApplyClick('employee')}
  className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-[#214078] text-white px-15 py-4 rounded-lg font-semibold hover:bg-[#0d2552] transition"
>
  Apply Now
</button>

  </div>


    {/* Internship Card */}
    <div className="relative h-150 rounded-xl bg-[url('/Images/internee.png')] bg-cover bg-center shadow-lg hover:shadow-xl transition"
    >
    {/* Apply Button */}
  <button
  onClick={() => handleApplyClick('internee')}
  className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-[#db762a] text-white px-15 py-4 rounded-lg font-semibold hover:bg-[#c56c29] transition"
>
  Apply Now
</button>


  </div>
</div>
</section>


<section className="py-16 relative">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8relative">
    
    {/* Heading: Positioned specifically to align with the SVG gap */}
    <h2 className="text-5xl font-bold text-center text-[#1e3a5f] mb-[-40px] relative z-20 bg-transparent">
      Want to Join our Team!
    </h2>

    {/* Container */}
    <div className="relative px-16 min-h-[200px] flex items-center pt-8">
      
      {/* Custom SVG Border */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none" 
        viewBox="0 0 1200 600" 
        fill="none" 
        preserveAspectRatio="none"
      >
        <path 
          d="M 300 50 
             L 60 50 
             Q 50 50 50 100 
             L 50 450 
             Q 50 500 100 500 
             L 1100 500 
             Q 1150 500 1150 550 
             L 1150 100 
             Q 1150 50 1100 50 
             L 900 50" 
          stroke="#b8d4f1" 
          strokeWidth="3" 
        />
      </svg>

      {/* Textured overlay background - matches rounded corners of SVG */}
      <div className="absolute inset-4 opacity-20 pointer-events-none rounded-[40px] bg-gradient-to-br from-[#e8f0fe] to-[#f0f4f8] -z-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iIzIxNDA3OCIgb3BhY2l0eT0iLjA4IiBjeD0iMjAiIGN5PSIyMCIgcj0iMSIvPjwvZz48L3N2Zz4=')] bg-repeat rounded-[40px]"></div>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full relative z-10">
        {[
          { num: 1, title: "Submit", desc: "Application", color: "bg-[#f5a623]" },
          { num: 2, title: "Upload", desc: "CV", color: "bg-[#4a90e2]" },
          { num: 3, title: "Selection", desc: "Process", color: "bg-[#f5a623]" },
          { num: 4, title: "Get a Response", desc: "Within 24-48 hours", color: "bg-[#4a90e2]" },
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className={`${step.color} w-14 h-14 text-white rounded-tl-3xl rounded-tr-3xl rounded-br-3xl flex items-center justify-center text-xl font-bold shadow-md flex-shrink-0`}>
              {step.num}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-xl leading-tight">{step.title}</h3>
              <p className="text-gray-900 text-md font-bold">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      

      <section className="py-24 relative overflow-hidden flex items-center justify-center min-h-[500px]">
      
      {/* 1. THE ILLUSTRATION BACKGROUND */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `url('https://img.freepik.com/free-vector/flat-design-devops-illustration_23-2149373211.jpg?t=st=1715852544~exp=1715856144~hmac=8e24c6530a6c65b1d9c1598f8099238383437e6f88d75e5339f280a58e698188&w=1380')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
        }}
      />
      
      {/* 2. LIGHT OVERLAY (Creates the faded effect) */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/80 to-white z-0" />

      <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
        
        {/* HEADING (Centered in the gap) */}
        <div className="text-center relative z-20 mb-[-26px]">
          <h2 className="inline-block px-6 bg-transparent text-3xl md:text-4xl font-bold text-[#1e3a5f]">
            Benefits of Working at Devzone
          </h2>
        </div>

        {/* BORDER CONTAINER */}
        <div className="relative pt-16 pb-12 px-8 md:px-16">
          
          {/* CUSTOM SVG BORDER WITH GAP */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none" 
            viewBox="0 0 1200 400" 
            fill="none" 
            preserveAspectRatio="none"
          >
            <path 
              /* This path draws the line, leaves a gap at the top center, and rounds the corners */
              d="M 350 40 
                 L 100 40 
                 Q 40 40 40 100 
                 L 40 340 
                 Q 40 400 100 400 
                 L 1100 400 
                 Q 1160 400 1160 340 
                 L 1160 100 
                 Q 1160 40 1100 40 
                 L 850 40" 
              stroke="#cbdff2" 
              strokeWidth="3" 
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* INNER SEMI-TRANSPARENT CARD */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-md rounded-[50px] -z-10 shadow-sm border border-white/50"></div>

          {/* CONTENT GRID: 3 OPTIONS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 items-center">
            
            {/* Item 1 */}
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-white rounded-2xl p-3 shadow-blue-100 shadow-lg flex-shrink-0 border border-blue-50">
                <img src="https://cdn-icons-png.flaticon.com/512/3252/3252906.png" alt="growth" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2d4a77] leading-tight">Career Growth;</h3>
                <p className="text-gray-500 text-sm">Select Opportunities</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-white rounded-2xl p-3 shadow-blue-100 shadow-lg flex-shrink-0 border border-blue-50">
                <img src="https://cdn-icons-png.flaticon.com/512/2620/2620611.png" alt="process" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2d4a77] leading-tight">Real-World<br/>Process</h3>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-white rounded-2xl p-3 shadow-blue-100 shadow-lg flex-shrink-0 border border-blue-50">
                <img src="https://cdn-icons-png.flaticon.com/512/3135/3135810.png" alt="mentorship" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2d4a77] leading-tight">Mentorship<br/>& Training</h3>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>




        <section id="application-form" className="py-16 bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-4xl">
        {/* Main Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] text-center mb-10">
          Apply for a Position
        </h2>

        {/* Form Container */}
        <div className="bg-[#f8f9fc] rounded-[30px] shadow-sm border border-gray-100 overflow-hidden">
          
          {/* Tabs Navigation */}
          <div className="flex w-full border-b border-gray-200">
            <button
              onClick={() => setActiveTab('employee')}
              className={`flex-1 py-4 text-center font-semibold transition-all duration-300 ${
                activeTab === 'employee'
                  ? 'bg-[#1e3a5f] text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              Apply for an Employee
            </button>
            <button
              onClick={() => setActiveTab('internee')}
              className={`flex-1 py-4 text-center font-semibold transition-all duration-300 ${
                activeTab === 'internee'
                  ? 'bg-[#1e3a5f] text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              Apply for an Internee
            </button>
          </div>

          {/* Form Content */}
          <form className="p-8 md:p-12 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                  required
                />
              </div>

              {/* Phone Number Field */}
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-semibold text-gray-700">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                  required
                />
              </div>

              {/* Position (Auto-filled based on Tab) */}
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-semibold text-gray-700">Position Applying For</label>
                <input
                  type="text"
                  value={activeTab === 'employee' ? 'Full-time Employee' : 'Internee Program'}
                  disabled
                  className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

            {/* CV Upload Field */}
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-semibold text-gray-700">Upload Your CV</label>
              <div className="relative border-2 border-dashed border-gray-200 rounded-xl p-4 bg-white hover:bg-gray-50 transition-colors">
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept=".pdf,.doc,.docx"
                  required
                />
                <div className="flex items-center justify-between text-gray-500">
                  <span className="text-sm">Choose File (PDF, DOC)</span>
                  <span className="bg-gray-200 px-3 py-1 rounded text-xs text-gray-700 font-medium">Browse</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex justify-center">
              <button
                type="submit"
                className="w-full md:w-auto px-12 py-3 bg-[#e67e22] hover:bg-[#d35400] text-white font-bold rounded-xl shadow-lg shadow-orange-200 transition-all transform hover:-translate-y-1 active:scale-95"
              >
                Submit Application
              </button>
            </div>
          </form>

          {/* Footer Note */}
          <div className="bg-white py-4 border-t border-gray-100 text-center">
            <p className="text-gray-400 text-sm">
              <span className="inline-block w-8 h-[1px] bg-gray-200 align-middle mr-2"></span>
              We'll get back to you within 24-48 hours!
              <span className="inline-block w-8 h-[1px] bg-gray-200 align-middle ml-2"></span>
            </p>
          </div>
        </div>
      </div>
    </section>


      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Devzone</span>
              </div>
              <p className="text-gray-400 text-sm">
                Building the future of web technology, one line of code at a
                time.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Email: careers@devzone.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Tech Street</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 Devzone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
