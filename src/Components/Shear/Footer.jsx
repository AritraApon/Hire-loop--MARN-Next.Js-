import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-gray-400 py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Section: Logo & Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-900">

          {/* Logo & Description Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-1">
              {/* Custom SVG Logo based on image_8b5c9f.png and image_8afe24.png */}
              <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="28" fill="#1e88e5" fontSize="24" fontWeight="bold" fontFamily="sans-serif">hire</text>
                <circle cx="72" cy="20" r="10" stroke="url(#loopGradient)" strokeWidth="3.5" fill="none" />
                <path d="M66 20 C 66 14, 78 14, 78 20 C 78 26, 66 26, 66 20" stroke="#1e88e5" strokeWidth="2" fill="none" />
                <text x="85" y="28" fill="#f4511e" fontSize="24" fontWeight="bold" fontFamily="sans-serif">op</text>
                <defs>
                  <linearGradient id="loopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e88e5" />
                    <stop offset="100%" stopColor="#f4511e" />
                  </linearGradient>
                </defs>
              </svg>
            </Link>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
              The AI-native career platform. Built for people who take their work seriously.
            </p>
          </div>

          {/* Product Column */}
          <div className="space-y-4">
            <h3 className="text-[#5c54e5] font-semibold text-base">Product</h3>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="#" className="hover:text-white transition">Job discovery</Link></li>
              <li><Link href="#" className="hover:text-white transition">Worker AI</Link></li>
              <li><Link href="#" className="hover:text-white transition">Companies</Link></li>
              <li><Link href="#" className="hover:text-white transition">Salary data</Link></li>
            </ul>
          </div>

          {/* Navigations Column */}
          <div className="space-y-4">
            <h3 className="text-[#5c54e5] font-semibold text-base">Navigations</h3>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="#" className="hover:text-white transition">Help center</Link></li>
              <li><Link href="#" className="hover:text-white transition">Career library</Link></li>
              <li><Link href="#" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="space-y-4">
            <h3 className="text-[#5c54e5] font-semibold text-base">Resources</h3>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="#" className="hover:text-white transition">Brand Guideline</Link></li>
              <li><Link href="#" className="hover:text-white transition">Newsroom</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Socials & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-600">

          {/* Social Icons */}
          <div className="flex items-center space-x-3">
            {/* Facebook */}
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#121212] hover:bg-gray-800 transition text-gray-400 hover:text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
            </a>
            {/* Pinterest/Custom */}
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#3b32a3] text-white hover:bg-[#4c43c9] transition">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.27 2.68 7.91 6.46 9.32-.09-.8-.17-2.03.03-2.91.19-.8 1.23-5.22 1.23-5.22s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.57 2.25-.87 3.5-.25 1.05.52 1.91 1.55 1.91 1.86 0 3.29-1.96 3.29-4.8 0-2.51-1.8-4.26-4.38-4.26-2.98 0-4.73 2.24-4.73 4.54 0 .9.35 1.87.78 2.39.09.1.1.19.07.31-.08.32-.25 1.01-.28 1.15-.04.18-.14.22-.33.13-1.24-.58-2.01-2.39-2.01-3.85 0-3.14 2.28-6.02 6.57-6.02 3.45 0 6.13 2.46 6.13 5.74 0 3.43-2.16 6.19-5.16 6.19-1.01 0-1.96-.52-2.28-1.14 0 0-.5 1.9-.62 2.38-.23.87-.84 1.96-1.25 2.62C10.07 21.82 11.02 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
            </a>
          {/* LinkedIn */}
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#121212] hover:bg-gray-800 transition text-gray-400 hover:text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>

          {/* Copyright & Links */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center md:text-right">
            <span>Copyright 2024 — Programming Hero</span>
            <span className="hidden sm:inline text-gray-800">|</span>
            <div className="space-x-3">
              <Link href="#" className="hover:text-gray-400 transition">Terms & Policy</Link>
              <span>-</span>
              <Link href="#" className="hover:text-gray-400 transition">Privacy Guideline</Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;