// // File: src/pages/pricing/Pricing.jsx
// import { Check, X, Zap } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";

// const plans = [
//   {
//     name: "Starter",
//     price: "$499",
//     description: "Perfect for small startups looking to establish an online presence.",
//     features: [
//       "5 Custom Pages",
//       "Basic SEO Optimization",
//       "Mobile Responsive Design",
//       "1 Month Support",
//     ],
//     notIncluded: ["AI Content Strategy", "Advanced Analytics", "Priority Support"],
//     buttonText: "Start Starter",
//     popular: false,
//   },
//   {
//     name: "Growth",
//     price: "$999",
//     description: "The best choice for growing businesses needing advanced SEO & Dev.",
//     features: [
//       "15 Custom Pages",
//       "Advanced AI SEO Services",
//       "E-commerce Integration",
//       "MERN Stack Custom Logic",
//       "3 Months Priority Support",
//       "Social Media Management",
//     ],
//     notIncluded: ["Personal Account Manager"],
//     buttonText: "Go Pro",
//     popular: true, // Yeh plan highlight hoga
//   },
//   {
//     name: "Elite",
//     price: "Custom",
//     description: "Full-scale digital transformation for enterprise-level startups.",
//     features: [
//       "Unlimited Pages",
//       "Deep Learning AI SEO",
//       "Custom Enterprise Software",
//       "Full Digital Marketing Suite",
//       "24/7 Dedicated Support",
//       "Personal Account Manager",
//     ],
//     notIncluded: [],
//     buttonText: "Contact for Quote",
//     popular: false,
//   },
// ];

// const Pricing = () => {
//   return (
//     <div className="flex flex-col w-full min-h-screen bg-white pt-10">
      
//       {/* Header Section */}
//       <section className="py-20 bg-slate-50 relative overflow-hidden">
//         <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
//           <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
//             Simple, <span className="text-blue-600">Transparent</span> Pricing
//           </h1>
//           <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
//             Choose the perfect plan to scale your business. No hidden fees, just pure growth.
//           </p>
//         </div>
//       </section>

//       {/* Pricing Grid */}
//       <section className="py-20 -mt-10">
//         <div className="container mx-auto px-4 md:px-8 max-w-7xl">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            
//             {plans.map((plan, index) => (
//               <Card 
//                 key={index} 
//                 className={`relative flex flex-col transition-all duration-500 hover:-translate-y-4 shadow-lg hover:shadow-2xl border-2 
//                 ${plan.popular ? "border-blue-500 scale-105 z-10 bg-white" : "border-slate-100 bg-slate-50/50"}`}
//               >
//                 {/* Popular Badge */}
//                 {/* {plan.popular && (
//                   <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
//                     <Badge className="bg-blue-600 text-white px-4 py-1 uppercase tracking-widest text-xs font-bold">
//                       Most Popular
//                     </Badge>
//                   </div>
//                 )} */}

//                 <CardHeader className="text-center pt-10">
//                   <CardTitle className="text-xl font-bold text-slate-500 uppercase tracking-widest">
//                     {plan.name}
//                   </CardTitle>
//                   <div className="mt-4 flex items-baseline justify-center gap-1">
//                     <span className="text-5xl font-extrabold text-slate-900">{plan.price}</span>
//                     {plan.price !== "Custom" && <span className="text-slate-500 text-lg">/project</span>}
//                   </div>
//                   <p className="mt-4 text-slate-600 text-sm italic">{plan.description}</p>
//                 </CardHeader>

//                 <CardContent className="flex-grow pt-6">
//                   <ul className="space-y-4">
//                     {plan.features.map((feature, idx) => (
//                       <li key={idx} className="flex items-start gap-3 text-slate-700">
//                         <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
//                         <span className="text-sm font-medium">{feature}</span>
//                       </li>
//                     ))}
//                     {plan.notIncluded.map((feature, idx) => (
//                       <li key={idx} className="flex items-start gap-3 text-slate-400">
//                         <X className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
//                         <span className="text-sm line-through">{feature}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </CardContent>

//                 <CardFooter className="pb-10 pt-6">
//                   <Button 
//                     variant={plan.popular ? "default" : "outline"} 
//                     className={`w-full py-6 rounded-xl text-md font-bold transition-all
//                     ${plan.popular ? "bg-blue-600 hover:bg-blue-700 shadow-blue-200 shadow-xl" : "border-slate-200"}`}
//                   >
//                     {plan.popular && <Zap className="w-4 h-4 mr-2 fill-current" />}
//                     {plan.buttonText}
//                   </Button>
//                 </CardFooter>
//               </Card>
//             ))}

//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default Pricing;

// File: src/pages/pricing/Pricing.jsx
import { Check, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const plans = [
  { name: "Starter", price: "$499", description: "Perfect for small startups looking to establish an online presence.", features: ["5 Custom Pages", "Basic SEO Optimization", "Mobile Responsive Design", "1 Month Support"], notIncluded: ["AI Content Strategy", "Advanced Analytics", "Priority Support"], buttonText: "Start Starter", popular: false },
  { name: "Growth", price: "$999", description: "The best choice for growing businesses needing advanced SEO & Dev.", features: ["15 Custom Pages", "Advanced AI SEO Services", "E-commerce Integration", "MERN Stack Custom Logic", "3 Months Priority Support", "Social Media Management"], notIncluded: ["Personal Account Manager"], buttonText: "Go Pro", popular: true },
  { name: "Elite", price: "Custom", description: "Full-scale digital transformation for enterprise-level startups.", features: ["Unlimited Pages", "Deep Learning AI SEO", "Custom Enterprise Software", "Full Digital Marketing Suite", "24/7 Dedicated Support", "Personal Account Manager"], notIncluded: [], buttonText: "Contact for Quote", popular: false },
];

const Pricing = () => {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white pt-10">
      
      <section className="py-20 relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2036&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-slate-50/90 z-0"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 md:px-8 text-center relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">Simple, <span className="text-blue-600">Transparent</span> Pricing</h1>
          <p className="text-lg md:text-xl text-slate-700 font-medium max-w-2xl mx-auto">Choose the perfect plan to scale your business. No hidden fees, just pure growth.</p>
        </motion.div>
      </section>

      <section className="py-20 -mt-10">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            
            {plans.map((plan, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="h-full"
              >
                <Card className={`relative flex flex-col h-full transition-all duration-500 hover:-translate-y-4 shadow-lg hover:shadow-2xl border-2 ${plan.popular ? "border-blue-500 scale-100 lg:scale-105 z-10 bg-white" : "border-slate-100 bg-slate-50/50"}`}>
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                      <Badge className="bg-blue-600 text-white px-4 py-1 uppercase tracking-widest text-xs font-bold">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pt-10">
                    <CardTitle className="text-xl font-bold text-slate-500 uppercase tracking-widest">{plan.name}</CardTitle>
                    <div className="mt-4 flex items-baseline justify-center gap-1">
                      <span className="text-5xl font-extrabold text-slate-900">{plan.price}</span>
                      {plan.price !== "Custom" && <span className="text-slate-500 text-lg">/project</span>}
                    </div>
                    <p className="mt-4 text-slate-600 text-sm italic">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="flex-grow pt-6">
                    <ul className="space-y-4">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-700">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm font-medium">{feature}</span>
                        </li>
                      ))}
                      {plan.notIncluded.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-400">
                          <X className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
                          <span className="text-sm line-through">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="pb-10 pt-6">
                    <Button variant={plan.popular ? "default" : "outline"} className={`w-full py-6 rounded-xl text-md font-bold transition-all ${plan.popular ? "bg-blue-600 hover:bg-blue-700 shadow-blue-200 shadow-xl" : "border-slate-200"}`}>
                      {plan.popular && <Zap className="w-4 h-4 mr-2 fill-current" />}
                      {plan.buttonText}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
};

export default Pricing;