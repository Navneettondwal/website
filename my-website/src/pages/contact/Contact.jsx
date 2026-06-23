// // File: src/pages/contact/Contact.jsx
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Mail, Phone, MapPin, Send } from "lucide-react";

// const Contact = () => {
//   return (
//     <div className="flex flex-col w-full min-h-screen bg-slate-50 pt-10">
      
//       {/* Header Section */}
//       <section className="py-16 md:py-24 bg-white border-b border-slate-200">
//         <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
//           <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
//             Let's Build Something <span className="text-blue-600">Great</span>
//           </h1>
//           <p className="text-lg md:text-xl text-slate-600">
//             Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.
//           </p>
//         </div>
//       </section>

//       {/* Main Contact Section (Two Columns) */}
//       <section className="py-20">
//         <div className="container mx-auto px-4 md:px-8 max-w-6xl">
//           <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
            
//             {/* Left Side: Contact Information */}
//             <div className="bg-slate-900 text-white p-10 lg:p-16 lg:w-2/5 flex flex-col justify-between relative overflow-hidden">
//               {/* Background Decor */}
//               <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
              
//               <div className="relative z-10">
//                 <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
//                 <p className="text-slate-400 mb-10">
//                   Fill up the form and our team will get back to you within 24 hours.
//                 </p>

//                 <div className="space-y-8">
//                   <div className="flex items-center gap-4">
//                     <Phone className="w-6 h-6 text-blue-400" />
//                     <span className="text-lg">+971 555 123 4567</span>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <Mail className="w-6 h-6 text-blue-400" />
//                     <span className="text-lg">hello@startupx.com</span>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <MapPin className="w-6 h-6 text-blue-400" />
//                     <span className="text-lg">Tech Park, Jaipur, India</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Side: The Form */}
//             <div className="p-10 lg:p-16 lg:w-3/5">
//               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="space-y-2">
//                     <label className="text-sm font-medium text-slate-700">First Name</label>
//                     <Input type="text" placeholder="John" className="bg-slate-50 border-slate-200 focus-visible:ring-blue-500" />
//                   </div>
//                   <div className="space-y-2">
//                     <label className="text-sm font-medium text-slate-700">Last Name</label>
//                     <Input type="text" placeholder="Doe" className="bg-slate-50 border-slate-200 focus-visible:ring-blue-500" />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="space-y-2">
//                     <label className="text-sm font-medium text-slate-700">Email Address</label>
//                     <Input type="email" placeholder="john@company.com" className="bg-slate-50 border-slate-200 focus-visible:ring-blue-500" />
//                   </div>
//                   <div className="space-y-2">
//                     <label className="text-sm font-medium text-slate-700">Phone Number</label>
//                     <Input type="tel" placeholder="+1 (555) 000-0000" className="bg-slate-50 border-slate-200 focus-visible:ring-blue-500" />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-slate-700">How can we help?</label>
//                   <Textarea 
//                     placeholder="Tell us a little about your project..." 
//                     className="min-h-[150px] bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
//                   />
//                 </div>

//                 <Button className="w-full md:w-auto px-8 py-6 rounded-full bg-blue-600 hover:bg-blue-700 text-md shadow-lg hover:shadow-xl transition-all">
//                   Send Message <Send className="w-4 h-4 ml-2" />
//                 </Button>
//               </form>
//             </div>

//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default Contact;

// File: src/pages/contact/Contact.jsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50 pt-10">
      
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-16 md:py-24 bg-white border-b border-slate-200"
      >
        <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
            Let's Build Something <span className="text-blue-600">Great</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600">
            Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.
          </p>
        </div>
      </motion.section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
            
            {/* Left Side Info Sliding from Left */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900 text-white p-10 lg:p-16 lg:w-2/5 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
                <p className="text-slate-400 mb-10">Fill up the form and our team will get back to you within 24 hours.</p>
                <div className="space-y-8">
                  <div className="flex items-center gap-4"><Phone className="w-6 h-6 text-blue-400" /><span className="text-lg">+971 555 123 4567</span></div>
                  <div className="flex items-center gap-4"><Mail className="w-6 h-6 text-blue-400" /><span className="text-lg">hello@startupx.com</span></div>
                  <div className="flex items-center gap-4"><MapPin className="w-6 h-6 text-blue-400" /><span className="text-lg">Tech Park, Jaipur, India</span></div>
                </div>
              </div>
            </motion.div>

            {/* Right Side Form Sliding from Right */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-10 lg:p-16 lg:w-3/5"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><label className="text-sm font-medium text-slate-700">First Name</label><Input type="text" placeholder="John" className="bg-slate-50 border-slate-200" /></div>
                  <div className="space-y-2"><label className="text-sm font-medium text-slate-700">Last Name</label><Input type="text" placeholder="Doe" className="bg-slate-50 border-slate-200" /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><label className="text-sm font-medium text-slate-700">Email Address</label><Input type="email" placeholder="john@company.com" className="bg-slate-50 border-slate-200" /></div>
                  <div className="space-y-2"><label className="text-sm font-medium text-slate-700">Phone Number</label><Input type="tel" placeholder="+1 (555) 000-0000" className="bg-slate-50 border-slate-200" /></div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">How can we help?</label>
                  <Textarea placeholder="Tell us a little about your project..." className="min-h-[150px] bg-slate-50 border-slate-200" />
                </div>
                <Button className="w-full md:w-auto px-8 py-6 rounded-full bg-blue-600 hover:bg-blue-700 text-md shadow-lg hover:shadow-xl transition-all">
                  Send Message <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;