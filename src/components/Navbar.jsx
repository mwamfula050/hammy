import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "Branches", path: "/branches" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 backdrop-blur-lg bg-black/40 border-b border-white/10">
      <div className="flex justify-between items-center p-4 max-w-7xl mx-auto">

        {/* LOGO / BRAND */}
        <h1 className="text-xl md:text-2xl font-bold text-blue-400">
          Hammy Distributor Ltd.
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex space-x-8">
          {links.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              className={`relative group ${
                location.pathname === link.path
                  ? "text-blue-400"
                  : "text-white"
              }`}
            >
              {link.name}

              {/* HOVER UNDERLINE */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden flex flex-col items-center space-y-4 pb-6 bg-black/70"
          >
            {links.map((link, i) => (
              <Link
                key={i}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`${
                  location.pathname === link.path
                    ? "text-blue-400"
                    : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;