import React from "react";
import email from "../../assets/images/email icon.png";
import linkedin from "../../assets/images/linkedin icon.png";
import github from "../../assets/images/github icon.png";
import phone from "../../assets/images/call icon.png"; // optional if available

const Footer = () => {
  return (
    <footer
      id="Footer"
      className="mt-24 text-white relative bg-gradient-to-r from-[#0f172a] via-[#1e2b45] to-[#111827] py-12 px-6 md:px-20 rounded-t-2xl shadow-xl shadow-blue-900/30 overflow-hidden"
    >
      {/* Top Neon Glow Border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 blur-sm opacity-80"></div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
        {/* Left Side - Heading */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-400 mb-2">
            Contact
          </h1>
          <h3 className="text-gray-300 text-base md:text-xl">
            Feel free to reach out anytime
          </h3>
        </div>

        {/* Right Side - Contact Info */}
        <ul className="text-sm md:text-lg space-y-4 text-gray-300">
          <li className="flex items-center justify-center md:justify-start gap-3 hover:text-blue-400 transition-all duration-300">
            <img src={phone} alt="phone" width={22} height={22} />
            <span>+92 301 4738095</span>
          </li>
          <li className="flex items-center justify-center md:justify-start gap-3 hover:text-blue-400 transition-all duration-300">
            <img src={email} alt="email" width={22} height={22} />
            <a
              href="mailto:shoaibnaseer001@gmail.com"
              className="hover:underline"
            >
              shoaibnaseer001@gmail.com
            </a>
          </li>
          <li className="flex items-center justify-center md:justify-start gap-3 hover:text-blue-400 transition-all duration-300">
            <img src={linkedin} alt="linkedin" width={22} height={22} />
            <a
              href="https://www.linkedin.com/in/shuaib-ahmed-007"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Shuaib Ahmed-007
            </a>
          </li>
          <li className="flex items-center justify-center md:justify-start gap-3 hover:text-blue-400 transition-all duration-300">
            <img src={github} alt="github" width={22} height={22} />
            <a
              href="https://github.com/Shuaib09"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Shuaib09
            </a>
          </li>
        </ul>
      </div>

      {/* Divider Line */}
      <div className="border-t border-blue-300/20 mt-10 pt-6 text-center text-gray-400 text-sm relative z-10">
        © {new Date().getFullYear()} Muhammad Shoaib. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
