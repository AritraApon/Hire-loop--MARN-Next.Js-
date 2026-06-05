import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative bg-[#0a0a0a] text-white min-h-[90vh] flex flex-col justify-between overflow-hidden pt-12">

      {/* Background Globe Image */}
      <div className="absolute inset-x-0 bottom-0 w-full h-[60%] md:h-[75%] lg:h-[85%] z-0 select-none pointer-events-none opacity-80">
        <Image
          src="/images/globe.png" // আপনার দেওয়া ফাইল পাথ
          alt="Globe Background"
          fill
          priority
          className="object-cover object-top"
        />
        {/* Smooth Blend Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a] opacity-90" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex-1 flex flex-col items-center justify-center space-y-8 mt-6">

        {/* Top Badge: 50,000+ New Jobs */}
        <div className="inline-flex items-center gap-2 bg-[#161616]/80 border border-gray-800 backdrop-blur-md px-4 py-1.5 rounded-full text-xs md:text-sm tracking-wide text-gray-400 shadow-xl">
          <span className="text-base">💼</span>
          <span className="text-white font-semibold">50,000+</span> NEW JOBS THIS MONTH
        </div>

        {/* Hero Main Heading */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent max-w-2xl leading-tight">
          Find Your Dream Job Today
        </h1>

        {/* Subtitle / Description */}
        <p className="text-gray-400 text-sm md:text-base lg:text-lg max-w-xl mx-auto leading-relaxed">
          HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
        </p>

        {/* Search Bar Container */}
        <div className="w-full max-w-2xl bg-[#121212]/90 border border-gray-800 rounded-2xl md:rounded-full p-2 flex flex-col md:flex-row items-center gap-2 shadow-2xl backdrop-blur-md">

          {/* Job Title Input */}
          <div className="w-full flex items-center gap-3 px-3 py-2 md:py-1">
            <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-sm focus:outline-none text-gray-200 placeholder-gray-600"
            />
          </div>

          {/* Desktop Inner Divider */}
          <div className="hidden md:block h-6 w-[1px] bg-gray-800" />

          {/* Location Input */}
          <div className="w-full flex items-center gap-3 px-3 py-2 md:py-1">
            <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <input
              type="text"
              placeholder="Location or Remote"
              className="w-full bg-transparent text-sm focus:outline-none text-gray-200 placeholder-gray-600"
            />
          </div>

          {/* Search Button */}
          <button className="w-full md:w-auto bg-[#4f46e5] hover:bg-[#4338ca] p-3 md:p-3.5 rounded-xl md:rounded-full flex items-center justify-center text-white shadow-lg transition shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Trending Positions */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm text-gray-500 pt-2">
          <span>Trending Position:</span>
          {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map((tag, idx) => (
            <span key={idx} className="bg-[#161616]/60 border border-gray-800 px-3 py-1 rounded-full text-gray-300 hover:border-gray-600 cursor-pointer transition">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Text Overlaying the Globe */}
      <div className="relative z-10 w-full text-center pb-12 md:pb-16 px-4 mt-auto">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-light max-w-xl mx-auto text-gray-200 leading-snug">
          Assisting over <span className="text-white font-semibold">15,000 job seekers</span> find their dream positions.
        </h2>
      </div>

    </section>
  );
};

export default Hero;