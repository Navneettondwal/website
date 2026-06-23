// // File: src/pages/home/FAQ.jsx
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";

// const faqs = [
//   {
//     question: "What makes your AI SEO Services different?",
//     answer: "We leverage cutting-edge machine learning algorithms to analyze search trends, optimize content contextually, and predict ranking changes. It's not just keywords; it's smart, data-driven growth.",
//   },
//   {
//     question: "Do you build custom websites or use templates?",
//     answer: "We build 100% custom, modern web applications using the MERN stack (MongoDB, Express, React, Node.js). Everything is tailored to your startup's specific needs and branding.",
//   },
//   {
//     question: "How long does it take to see results from SEO?",
//     answer: "While standard SEO usually takes 3-6 months to show significant results, our AI-driven SEO strategies often help identify low-hanging fruits for quicker wins within the first few weeks.",
//   },
//   {
//     question: "Can you handle both design and content writing?",
//     answer: "Absolutely! We provide end-to-end solutions. From UI/UX design and MERN stack development to highly engaging, SEO-optimized content writing, we've got you covered.",
//   },
// ];

// const FAQ = () => {
//   return (
//     <section className="py-20 bg-slate-50">
//       <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
//         {/* Section Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
//             Frequently Asked Questions
//           </h2>
//           <p className="text-lg text-slate-600">
//             Got questions? We've got answers to help you understand our process.
//           </p>
//         </div>

//         {/* Shadcn Accordion */}
//         <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200/60">
//           <Accordion type="single" collapsible className="w-full">
//             {faqs.map((faq, index) => (
//               <AccordionItem key={index} value={`item-${index}`}>
//                 <AccordionTrigger className="text-left text-lg font-medium text-slate-800 hover:text-blue-600 transition-colors">
//                   {faq.question}
//                 </AccordionTrigger>
//                 <AccordionContent className="text-base text-slate-600 leading-relaxed">
//                   {faq.answer}
//                 </AccordionContent>
//               </AccordionItem>
//             ))}
//           </Accordion>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default FAQ;

// File: src/pages/home/FAQ.jsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { question: "What makes your AI SEO Services different?", answer: "We leverage cutting-edge machine learning algorithms to analyze search trends, optimize content contextually, and predict ranking changes. It's not just keywords; it's smart, data-driven growth." },
  { question: "Do you build custom websites or use templates?", answer: "We build 100% custom, modern web applications using the MERN stack. Everything is tailored to your startup's specific needs and branding." },
  { question: "How long does it take to see results from SEO?", answer: "While standard SEO usually takes 3-6 months to show significant results, our AI-driven SEO strategies often help identify low-hanging fruits for quicker wins within the first few weeks." },
  { question: "Can you handle both design and content writing?", answer: "Absolutely! We provide end-to-end solutions. From UI/UX design and MERN stack development to highly engaging, SEO-optimized content writing, we've got you covered." },
];

const FAQ = () => {
  return (
    <section className="py-20 relative bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
      <div className="absolute inset-0 bg-slate-50/95 z-0"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 max-w-4xl">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-slate-700 font-medium">Got questions? We've got answers to help you understand our process.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200/60"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-medium text-slate-800 hover:text-blue-600 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-slate-600 leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

      </div>
    </section>
  );
};

export default FAQ;