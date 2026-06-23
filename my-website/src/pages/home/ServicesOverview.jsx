// // File: src/pages/home/ServicesOverview.jsx
// import { Link } from "react-router-dom";
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
// import { Code, TrendingUp, Sparkles, PenTool, Share2 } from "lucide-react"; 

// const servicesData = [
//   {
//     title: "Website Development",
//     description: "Modern, scalable, and responsive MERN stack web applications built for high performance.",
//     icon: <Code className="w-8 h-8 text-blue-500" />,
//     link: "/services/website-development",
//   },
//   {
//     title: "AI SEO Services",
//     description: "Next-generation AI-driven strategies to skyrocket your search engine rankings and dominate your niche.",
//     icon: <Sparkles className="w-8 h-8 text-purple-500" />,
//     link: "/services/ai-seo",
//   },
//   {
//     title: "SEO Services",
//     description: "Data-backed on-page and off-page optimization to consistently drive organic traffic to your website.",
//     icon: <TrendingUp className="w-8 h-8 text-green-500" />,
//     link: "/services/seo",
//   },
//   {
//     title: "Social Media Services",
//     description: "Engaging campaigns and community management to build a loyal audience across all platforms.",
//     icon: <Share2 className="w-8 h-8 text-pink-500" />,
//     link: "/services/social-media",
//   },
//   {
//     title: "Content Writing",
//     description: "Compelling, conversion-focused copy that perfectly captures your brand's unique voice.",
//     icon: <PenTool className="w-8 h-8 text-orange-500" />,
//     link: "/services/content-writing",
//   },
// ];

// const ServicesOverview = () => {
//   return (
//     <section className="py-20 bg-white">
//       <div className="container mx-auto px-4 md:px-8">
        
//         {/* Section Header */}
//         <div className="text-center max-w-2xl mx-auto mb-16">
//           <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
//             Our Premium Services
//           </h2>
//           <p className="text-lg text-slate-600">
//             Everything your startup needs to build, scale, and dominate the digital market.
//           </p>
//         </div>

//         {/* Services Grid - Bento Style */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
//           {servicesData.map((service, index) => (
//             <Link key={index} to={service.link} className="group">
//               <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-slate-200/60 bg-slate-50 hover:bg-white cursor-pointer overflow-hidden relative">
//                 {/* Decorative background gradient on hover */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                
//                 <div className="relative z-10">
//                   <CardHeader>
//                     <div className="mb-4 p-4 bg-white rounded-xl shadow-sm inline-flex items-center justify-center w-16 h-16 group-hover:scale-110 transition-transform duration-300">
//                       {service.icon}
//                     </div>
//                     <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
//                       {service.title}
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <CardDescription className="text-base text-slate-600 leading-relaxed">
//                       {service.description}
//                     </CardDescription>
//                   </CardContent>
//                 </div>
//               </Card>
//             </Link>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default ServicesOverview;

// File: src/pages/home/ServicesOverview.jsx
import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Code, TrendingUp, Sparkles, PenTool, Share2 } from "lucide-react"; 
import { motion } from "framer-motion";

const servicesData = [
  { title: "Website Development", description: "Modern, scalable, and responsive MERN stack web applications built for high performance.", icon: <Code className="w-8 h-8 text-blue-500" />, link: "/services/website-development" },
  { title: "AI SEO Services", description: "Next-generation AI-driven strategies to skyrocket your search engine rankings and dominate your niche.", icon: <Sparkles className="w-8 h-8 text-purple-500" />, link: "/services/ai-seo" },
  { title: "SEO Services", description: "Data-backed on-page and off-page optimization to consistently drive organic traffic to your website.", icon: <TrendingUp className="w-8 h-8 text-green-500" />, link: "/services/seo" },
  { title: "Social Media Services", description: "Engaging campaigns and community management to build a loyal audience across all platforms.", icon: <Share2 className="w-8 h-8 text-pink-500" />, link: "/services/social-media" },
  { title: "Content Writing", description: "Compelling, conversion-focused copy that perfectly captures your brand's unique voice.", icon: <PenTool className="w-8 h-8 text-orange-500" />, link: "/services/content-writing" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 } // Cards ek ke baad ek aayenge
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const ServicesOverview = () => {
  return (
    <section className="py-20 relative bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
      <div className="absolute inset-0 bg-slate-100/95 z-0"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">Our Premium Services</h2>
          <p className="text-lg text-slate-700 font-medium">Everything your startup needs to build, scale, and dominate the digital market.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto"
        >
          {servicesData.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link to={service.link} className="group block h-full">
                <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-slate-200/60 bg-white/90 backdrop-blur-sm hover:bg-white cursor-pointer overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                  <div className="relative z-10">
                    <CardHeader>
                      <div className="mb-4 p-4 bg-white rounded-xl shadow-sm inline-flex items-center justify-center w-16 h-16 group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </div>
                      <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base text-slate-600 leading-relaxed">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesOverview;