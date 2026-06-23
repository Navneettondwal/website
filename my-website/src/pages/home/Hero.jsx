// // File: src/pages/home/Hero.jsx
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";

// const Hero = () => {
//   return (
//     <section className="relative w-full bg-slate-50 py-20 md:py-32 overflow-hidden">
//       <div className="absolute inset-0 z-0">
//         <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
//         <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
//       </div>

//       <div className="container relative z-10 mx-auto px-4 md:px-8 text-center">
//         <div className="max-w-4xl mx-auto space-y-8">
          
//           <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900">
//             Scale Your Business With <br className="hidden md:block" />
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//               Next-Gen Solutions
//             </span>
//           </h1>

//           <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
//             We provide cutting-edge SEO, AI-driven marketing, and modern web development to help your startup dominate the digital landscape.
//           </p>

//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
//             <Link to="/services">
//               <Button size="lg" className="w-full sm:w-auto text-md px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
//                 Explore Services
//               </Button>
//             </Link>
//             <Link to="/contact">
//               <Button size="lg" variant="outline" className="w-full sm:w-auto text-md px-8 py-6 rounded-full border-2 hover:bg-slate-100 transition-all">
//                 Book a Free Consultation
//               </Button>
//             </Link>
//           </div>
          
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// File: src/pages/home/Hero.jsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full bg-[url('https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center py-20 md:py-32 overflow-hidden">
      
      <div className="absolute inset-0 bg-slate-50/90 backdrop-blur-[2px] z-0"></div>

      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900"
          >
            Scale Your Business With <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Next-Gen Solutions
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-slate-700 font-medium max-w-2xl mx-auto"
          >
            We provide cutting-edge SEO, AI-driven marketing, and modern web development to help your startup dominate the digital landscape.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link to="/services">
              <Button size="lg" className="w-full sm:w-auto text-md px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Explore Services
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-md px-8 py-6 rounded-full border-2 hover:bg-slate-200 transition-all bg-white/50 backdrop-blur-sm">
                Book a Free Consultation
              </Button>
            </Link>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;