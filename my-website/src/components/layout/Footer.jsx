// File: src/components/layout/Footer.jsx
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 md:py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Top Section: Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-white">
              Startup<span className="text-blue-500">X</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              We provide cutting-edge SEO, AI-driven marketing, and modern web development to help your startup dominate the digital landscape.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/portfolio" className="hover:text-blue-400 transition-colors">Portfolio & Case Studies</Link></li>
              <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Our Blog</Link></li>
              <li><Link to="/pricing" className="hover:text-blue-400 transition-colors">Pricing Plans</Link></li>
              <li><Link to="/faq" className="hover:text-blue-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Services</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Website Development</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">AI SEO Services</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Traditional SEO</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Social Media Marketing</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Content Writing</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li className="text-slate-400">hello@startupx.com</li>
              <li className="text-slate-400">+1 (555) 123-4567</li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Copyright & Legal */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} StartupX. All rights reserved.</p>
          <div className="flex space-x-6">
            {/* Legal Pages */}
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;