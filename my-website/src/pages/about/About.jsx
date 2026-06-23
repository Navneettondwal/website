// // File: src/pages/about/About.jsx
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Target, Users, Zap, Award } from "lucide-react";

// const stats = [
//   { icon: <Users className="w-6 h-6 text-blue-500" />, count: "50+", label: "Happy Clients" },
//   { icon: <Target className="w-6 h-6 text-purple-500" />, count: "100+", label: "Projects Delivered" },
//   { icon: <Award className="w-6 h-6 text-orange-500" />, count: "99%", label: "Success Rate" },
//   { icon: <Zap className="w-6 h-6 text-green-500" />, count: "24/7", label: "Support" },
// ];

// const About = () => {
//   return (
//     <div className="flex flex-col w-full min-h-screen bg-white pt-10">
      
//       {/* Hero Section of About Page */}
//       <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
//         <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
//           <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
//             Who We Are
//           </h1>
//           <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
//             We are a team of passionate developers, marketers, and AI enthusiasts dedicated to helping startups scale through innovative digital solutions.
//           </p>
//         </div>
//       </section>

//       {/* Main Content & Stats Section */}
//       <section className="py-20">
//         <div className="container mx-auto px-4 md:px-8 max-w-6xl">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
//             {/* Left Side: Story Text */}
//             <div className="space-y-6">
//               <h2 className="text-3xl font-bold text-slate-900">
//                 Driven by Data, <br/> Powered by Creativity
//               </h2>
//               <p className="text-lg text-slate-600 leading-relaxed">
//                 Founded with the vision to bridge the gap between complex technology and business growth, our agency specializes in MERN stack development and AI-driven SEO. 
//               </p>
//               <p className="text-lg text-slate-600 leading-relaxed">
//                 We don't just deliver services; we partner with you to understand your core audience, craft compelling narratives, and build scalable platforms that stand the test of time.
//               </p>
              
//               <div className="pt-4">
//                 <Link to="/contact">
//                   <Button size="lg" className="rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
//                     Work With Us
//                   </Button>
//                 </Link>
//               </div>
//             </div>

//             {/* Right Side: Stats Grid */}
//             <div className="grid grid-cols-2 gap-6">
//               {stats.map((stat, index) => (
//                 <div key={index} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
//                   <div className="mb-4 p-3 bg-white rounded-full shadow-sm">
//                     {stat.icon}
//                   </div>
//                   <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.count}</h3>
//                   <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default About;

// File: src/pages/about/About.jsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Target, Users, Zap, Award } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: <Users className="w-6 h-6 text-blue-500" />, count: "50+", label: "Happy Clients" },
  { icon: <Target className="w-6 h-6 text-purple-500" />, count: "100+", label: "Projects Delivered" },
  { icon: <Award className="w-6 h-6 text-orange-500" />, count: "99%", label: "Success Rate" },
  { icon: <Zap className="w-6 h-6 text-green-500" />, count: "24/7", label: "Support" },
];

const About = () => {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white pt-10">
      
      <section className="py-16 md:py-24 relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-slate-50/90 z-0"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 md:px-8 text-center relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">Who We Are</h1>
          <p className="text-lg md:text-xl text-slate-700 font-medium max-w-3xl mx-auto">We are a team of passionate developers, marketers, and AI enthusiasts dedicated to helping startups scale through innovative digital solutions.</p>
        </motion.div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Side Slide-in */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-slate-900">Driven by Data, <br/> Powered by Creativity</h2>
              <p className="text-lg text-slate-600 leading-relaxed">Founded with the vision to bridge the gap between complex technology and business growth, our agency specializes in MERN stack development and AI-driven SEO.</p>
              <p className="text-lg text-slate-600 leading-relaxed">We don't just deliver services; we partner with you to understand your core audience, craft compelling narratives, and build scalable platforms that stand the test of time.</p>
              <div className="pt-4">
                <Link to="/contact">
                  <Button size="lg" className="rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-1">Work With Us</Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Side Stats Fade-up */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <div key={index} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="mb-4 p-3 bg-white rounded-full shadow-sm">{stat.icon}</div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.count}</h3>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default About;