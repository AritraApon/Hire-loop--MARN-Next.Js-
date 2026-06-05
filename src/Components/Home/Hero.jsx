import Image from "next/image";

const Hero = () => {
  const stats = [
    {
      id: 1,
      number: "50K",
      label: "Active Jobs",
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 2,
      number: "12K",
      label: "Companies",
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      id: 3,
      number: "2M",
      label: "Job Seekers",
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      id: 4,
      number: "97%",
      label: "Satisfaction Rate",
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative bg-[#070708] text-white min-h-screen flex flex-col pt-16 pb-20">

     {/* 1. Globe Image Wrapper - Perfectly Fixed & Purple Shielded */}
<div className="absolute inset-x-0 bottom-0 w-full h-[550px] md:h-[700px] lg:h-[1000px] z-0 select-none pointer-events-none overflow-hidden">
  <div className="relative w-full h-full">
    <Image
      src="/globe.png" // আপনার ফোল্ডার পাথ অনুযায়ী
      alt="Globe Network Background"
      fill
      priority
      className="object-cover scale-[1.5] md:scale-125 lg:scale-110 object-[center_38%] md:object-[center_32%] lg:object-[center_28%]"
    />
  </div>
  {/* Multi-layered smooth overlay to completely block purple top and blend with #070708 */}
  <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708] opacity-100" />
  <div className="absolute inset-x-0 top-0 h-40 bg-[#070708]" /> {/* ওপরে এক্সট্রা ডার্ক ব্লক যাতে বেগুনি লিক না করে */}
  <div className="absolute inset-0 bg-black/10 backdrop-blur-[0.5px]" />
</div>

      {/* 2. Top Content: Headers & Search Bar */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-8 w-full mt-4">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#121214]/80 border border-gray-800/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs tracking-wider text-gray-400 shadow-xl">
          <span>💼</span>
          <span className="text-white font-semibold">50,000+</span> NEW JOBS THIS MONTH
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-[1.15]">
          Find Your Dream Job Today
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed opacity-80">
          HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
        </p>

        {/* Responsive Search Bar */}
        <div className="w-full max-w-2xl mx-auto bg-[#111113]/90 border border-gray-800/80 rounded-2xl md:rounded-full p-2 flex flex-col md:flex-row items-center gap-2 shadow-2xl backdrop-blur-md">
          <div className="w-full flex items-center gap-3 px-3 py-1">
            <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-sm focus:outline-none text-gray-200 placeholder-gray-600"
            />
          </div>

          <div className="hidden md:block h-6 w-[1px] bg-gray-800" />

          <div className="w-full flex items-center gap-3 px-3 py-1">
            <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <input
              type="text"
              placeholder="Location or Remote"
              className="w-full bg-transparent text-sm focus:outline-none text-gray-200 placeholder-gray-600"
            />
          </div>

          <button className="w-full md:w-auto bg-[#4f46e5] hover:bg-[#4338ca] p-3 md:p-3.5 rounded-xl md:rounded-full flex items-center justify-center text-white shadow-lg transition duration-200 shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500 pt-1">
          <span>Trending Position:</span>
          {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map((tag, idx) => (
            <span key={idx} className="bg-[#161619]/80 border border-gray-800/60 px-3 py-1 rounded-full text-gray-300 hover:border-gray-600 cursor-pointer transition">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Middle Content: Assisting Subtitle (Shifted lower onto the globe arc) */}
      <div className="relative z-10 w-full text-center mt-32 mb-16 md:mt-40 md:mb-20 lg:mt-48 px-4">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-medium max-w-2xl mx-auto text-gray-200 leading-snug tracking-wide">
          Assisting over <span className="text-white font-semibold">15,000 job seekers</span> <br className="hidden sm:inline" /> find their dream positions.
        </h2>
      </div>

      {/* 4. Bottom Content: Grid Stats Cards */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((item) => (
            <div
              key={item.id}
              className="bg-[#09090b]/90 border border-gray-900/40 rounded-2xl p-6 text-left shadow-2xl backdrop-blur-md flex flex-col justify-between min-h-[150px] hover:border-gray-800/50 transition duration-300"
            >
              <div className="mb-4 bg-[#121214] w-9 h-9 flex items-center justify-center rounded-xl border border-gray-800/40">
                {item.icon}
              </div>

              <div className="space-y-0.5">
                <div className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                  {item.number}
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Hero;