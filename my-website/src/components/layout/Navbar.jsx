// // File: src/components/layout/Navbar.jsx
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";

// const Navbar = () => {
//   return (
//     <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
//       <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl">
        
//         {/* Logo */}
//         <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
//           Startup<span className="text-blue-600">X</span>
//         </Link>

//         {/* Desktop Navigation Links */}
//         <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
//           <Link to="/" className="hover:text-blue-600 transition-colors">
//             Home
//           </Link>
//           <Link to="/about" className="hover:text-blue-600 transition-colors">
//             About
//           </Link>
          
//           {/* Services Link - Baad mein isko dropdown bana lenge */}
//           <Link to="/services" className="hover:text-blue-600 transition-colors">
//             Services
//           </Link>
          
//           <Link to="/portfolio" className="hover:text-blue-600 transition-colors">
//             Portfolio
//           </Link>
//           <Link to="/pricing" className="hover:text-blue-600 transition-colors">
//             Pricing
//           </Link>
//           <Link to="/faq" className="hover:text-blue-600 transition-colors">
//             FAQ
//           </Link>
//         </div>

//         {/* Call to Action Button */}
//         <div className="flex items-center gap-4">
//           <Link to="/contact">
//             <Button className="rounded-full px-6 shadow-sm hover:shadow-md transition-all">
//               Get in Touch
//             </Button>
//           </Link>
//         </div>

//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// File: src/components/layout/Navbar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  // Mobile menu ka state handle karne ke liye
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false); // Click karne par menu band ho jaye

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl">
        
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="text-2xl font-extrabold tracking-tight text-slate-900">
          Startup<span className="text-blue-600">X</span>
        </Link>

        {/* Desktop Navigation Links (Sirf bade screens par dikhega) */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/about" className="hover:text-blue-600 transition-colors">About</Link>
          <Link to="/services" className="hover:text-blue-600 transition-colors">Services</Link>
          <Link to="/portfolio" className="hover:text-blue-600 transition-colors">Portfolio</Link>
          <Link to="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link>
          <Link to="/faq" className="hover:text-blue-600 transition-colors">FAQ</Link>
        </div>

        {/* Call to Action Button (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/contact">
            <Button className="rounded-full px-6 shadow-sm hover:shadow-md transition-all">
              Get in Touch
            </Button>
          </Link>
        </div>

        {/* Hamburger Menu Button (Sirf mobile par dikhega) */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="text-slate-600 hover:text-blue-600 focus:outline-none transition-colors">
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Dropdown Menu (Framer Motion Animation) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 space-y-5 font-medium text-slate-600 text-lg shadow-inner">
              <Link to="/" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Home</Link>
              <Link to="/about" onClick={closeMenu} className="hover:text-blue-600 transition-colors">About</Link>
              <Link to="/services" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Services</Link>
              <Link to="/portfolio" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Portfolio</Link>
              <Link to="/pricing" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Pricing</Link>
              <Link to="/faq" onClick={closeMenu} className="hover:text-blue-600 transition-colors">FAQ</Link>
              <Link to="/contact" onClick={closeMenu} className="pt-4 border-t border-slate-100">
                <Button className="w-full rounded-full py-6 text-md shadow-sm">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;