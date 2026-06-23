// import { Link } from "react-router-dom";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { ExternalLink } from "lucide-react";

// const projectsData = [
//   {
//     id: 1,
//     title: "Otaku Threads E-commerce",
//     category: "Web Development",
//     description: "A full-stack premium merchandise platform featuring seamless checkout, user authentication, and a dynamic cart system.",
//     image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop", 
//     techStack: ["React", "Node.js", "MongoDB", "Tailwind"],
//     link: "#",
//   },
//   {
//     id: 2,
//     title: "FloodGuard GIS System",
//     category: "Data & Analytics",
//     description: "An early warning dashboard mapping river systems and integrating real-time dam analysis for proactive disaster management.",
//     image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
//     techStack: ["GIS Mapping", "Express", "Data Viz"],
//     link: "#",
//   },
//   {
//     id: 3,
//     title: "UAE Ride-Share Analytics",
//     category: "Market Research",
//     description: "Comprehensive survey analysis platform visualizing user perception, pricing models, and market penetration data.",
//     image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop",
//     techStack: ["React", "Shadcn UI", "Recharts"],
//     link: "#",
//   },
//   {
//     id: 4,
//     title: "Smart LMS Portal",
//     category: "Web Development",
//     description: "A modern Library Management System with REST APIs for inventory tracking, user lending history, and automated reminders.",
//     image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
//     techStack: ["MERN Stack", "REST API"],
//     link: "#",
//   }
// ];

// const Portfolio = () => {
//   return (
//     <div className="flex flex-col w-full min-h-screen bg-slate-50 pt-10">
      
//       {/* Portfolio Header */}
//       <section className="py-16 md:py-24 relative overflow-hidden">
//         <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
//           <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
//             Our <span className="text-blue-600">Work</span>
//           </h1>
//           <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
//             Explore some of our best projects. From robust data systems to visually stunning e-commerce platforms, we build to scale.
//           </p>
//         </div>
//       </section>

//       {/* Projects Grid with Animations */}
//       <section className="pb-24">
//         <div className="container mx-auto px-4 md:px-8 max-w-7xl">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
//             {projectsData.map((project) => (
//               <Card key={project.id} className="group overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white">
                
//                 {/* Image Section with Zoom Effect */}
//                 <div className="relative h-64 md:h-80 overflow-hidden bg-slate-200">
//                   <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
//                   <img 
//                     src={project.image} 
//                     alt={project.title} 
//                     className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
//                   />
//                   <div className="absolute top-4 left-4 z-20">
//                     <Badge variant="secondary" className="bg-white/90 text-slate-900 hover:bg-white backdrop-blur-sm">
//                       {project.category}
//                     </Badge>
//                   </div>
//                 </div>

//                 {/* Content Section */}
//                 <CardContent className="p-6 md:p-8">
//                   <div className="flex justify-between items-start mb-4">
//                     <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
//                       {project.title}
//                     </h3>
//                     <Link to={project.link} className="text-slate-400 hover:text-blue-600 transition-colors">
//                       <ExternalLink className="w-6 h-6" />
//                     </Link>
//                   </div>
                  
//                   <p className="text-slate-600 mb-6 leading-relaxed">
//                     {project.description}
//                   </p>

//                   {/* Tech Stack Tags */}
//                   <div className="flex flex-wrap gap-2">
//                     {project.techStack.map((tech, index) => (
//                       <Badge key={index} variant="outline" className="text-slate-500 border-slate-200">
//                         {tech}
//                       </Badge>
//                     ))}
//                   </div>
//                 </CardContent>

//               </Card>
//             ))}

//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default Portfolio;

// File: src/pages/portfolio/Portfolio.jsx
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const projectsData = [
  { id: 1, title: "Otaku Threads E-commerce", category: "Web Development", description: "A full-stack premium merchandise platform featuring seamless checkout.", image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop", techStack: ["React", "Node.js", "MongoDB", "Tailwind"], link: "#" },
  { id: 2, title: "FloodGuard GIS System", category: "Data & Analytics", description: "An early warning dashboard mapping river systems and integrating real-time dam analysis.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop", techStack: ["GIS Mapping", "Express", "Data Viz"], link: "#" },
  { id: 3, title: "UAE Ride-Share Analytics", category: "Market Research", description: "Comprehensive survey analysis platform visualizing user perception.", image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop", techStack: ["React", "Shadcn UI", "Recharts"], link: "#" },
  { id: 4, title: "Smart LMS Portal", category: "Web Development", description: "A modern Library Management System with REST APIs for inventory tracking.", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop", techStack: ["MERN Stack", "REST API"], link: "#" }
];

const Portfolio = () => {
  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50 pt-10">
      
      <section className="py-16 md:py-24 relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-slate-50/90 z-0"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 md:px-8 text-center relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">Our <span className="text-blue-600">Work</span></h1>
          <p className="text-lg md:text-xl text-slate-700 font-medium max-w-2xl mx-auto">Explore some of our best projects. From robust data systems to visually stunning platforms, we build to scale.</p>
        </motion.div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {projectsData.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white h-full">
                  <div className="relative h-64 md:h-80 overflow-hidden bg-slate-200">
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                    <div className="absolute top-4 left-4 z-20">
                      <Badge variant="secondary" className="bg-white/90 text-slate-900 hover:bg-white backdrop-blur-sm">{project.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 md:p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                      <Link to={project.link} className="text-slate-400 hover:text-blue-600 transition-colors"><ExternalLink className="w-6 h-6" /></Link>
                    </div>
                    <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-slate-500 border-slate-200">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;