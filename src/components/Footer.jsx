import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black/70 text-white mt-20 border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        {/* COMPANY INFO */}
        <div>
          <h2 className="text-xl font-bold text-blue-400 mb-4">
            Hammy Distributor Ltd.
          </h2>
          <p className="text-gray-400 text-sm">
            Reliable logistics and distribution of building materials across Tanzania.
            We ensure safe, fast, and efficient delivery.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <div className="flex flex-col space-y-2 text-gray-400 text-sm">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Road Transport</li>
            <li>Marine Transport</li>
            <li>Distribution</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Email: info@company.com</li>
            <li>Phone: +255 699 892 221/+255 774 412 321</li>
            <li>Tanzania (Tanga & Zanzibar)</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="text-center text-gray-500 text-sm border-t border-white/10 py-4">
        © 2026 Enterprises Company. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;