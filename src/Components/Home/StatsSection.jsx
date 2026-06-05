import Image from "next/image";

const StatsSection = () => {
  const stats = [
    {
      id: 1,
      number: "50K",
      label: "Active Jobs",
      icon: (
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 2,
      number: "12K",
      label: "Companies",
      icon: (
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      id: 3,
      number: "2M",
      label: "Job Seekers",
      icon: (
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7a3 3 0 110-6 3 3 0 010 6zm0 2a5 5 0 00-5 5v1h10v-1a5 5 0 00-5-5z" />
        </svg>
      ),
    },
    {
      id: 4,
      number: "97%",
      label: "Satisfication Rate",
      icon: (
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative bg-[#050505] text-white overflow-hidden pb-20 pt-10">

      {/* Globe Background Container (Top Portion focused) */}
      <div className="absolute inset-x-0 top-0 w-full h-[320px] md:h-[450px] z-0 select-none pointer-events-none opacity-75">
        <Image
          src="/globe.png" // public/images/globe.jpg
          alt="Globe Centerpiece"
          fill
          priority
          className="object-cover object-center scale-110"
        />
        {/* Gradients to match image_8ae09f.jpg blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Section Heading Text centered over the Globe */}
        <div className="mb-16 md:mb-24 pt-6 md:pt-12">
          <h2 className="text-2xl md:text-4xl font-normal max-w-2xl mx-auto text-gray-200 leading-snug tracking-wide">
            Assisting over <span className="text-white font-semibold">15,000 job seekers</span> <br className="hidden sm:inline" /> find their dream positions.
          </h2>
        </div>

        {/* 4 Grid Cards Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item) => (
            <div
              key={item.id}
              className="bg-[#0b0b0b]/90 border border-gray-900/60 rounded-2xl p-8 text-left shadow-2xl backdrop-blur-md flex flex-col justify-between min-h-[190px] hover:border-gray-800 transition duration-300"
            >
              {/* Card Icon */}
              <div className="mb-4">
                {item.icon}
              </div>

              {/* Card Data */}
              <div className="space-y-1">
                <div className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                  {item.number}
                </div>
                <div className="text-xs md:text-sm text-gray-500 font-medium">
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

export default StatsSection;