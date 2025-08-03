// import React from 'react'

// function Footer() {
//   return (
//     <section>
//         <div>
//             <h1>this is footer </h1>
//         </div>
//     </section>
//   )
// }

// export default Footer








import React from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand + About */}
        <div>
          <h2 className="text-2xl font-bold text-white">JobConnect</h2>
          <p className="mt-4 text-sm leading-6">
            Your trusted platform to connect job seekers with top companies.
            Explore opportunities, apply with ease, and grow your career.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">For Job Seekers</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/jobs" className="hover:text-white transition">Browse Jobs</a></li>
              <li><a href="/companies" className="hover:text-white transition">Companies</a></li>
              <li><a href="/resources" className="hover:text-white transition">Career Resources</a></li>
              <li><a href="/login" className="hover:text-white transition">Login</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">For Recruiters</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/post-job" className="hover:text-white transition">Post a Job</a></li>
              <li><a href="/plans" className="hover:text-white transition">Pricing Plans</a></li>
              <li><a href="/login" className="hover:text-white transition">Recruiter Login</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact Sales</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter + Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Stay Updated</h3>
          <form className="flex mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-l-md px-3 py-2 text-sm bg-gray-800 border border-gray-700 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-500 px-4 rounded-r-md text-white text-sm hover:bg-indigo-400"
            >
              Subscribe
            </button>
          </form>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white"><FaLinkedinIn /></a>
            <a href="#" aria-label="Twitter" className="hover:text-white"><FaTwitter /></a>
            <a href="#" aria-label="Instagram" className="hover:text-white"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} JobConnect. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
