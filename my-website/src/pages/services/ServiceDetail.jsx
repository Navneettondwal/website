import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

const serviceContent = {
  "website-development": {
    title: "Website Development",
    tagline: "Build scalable, fast, and modern MERN stack applications.",
    description: "We don't just build websites; we build digital experiences. Our web development team specializes in React, Node.js, and modern UI frameworks to deliver robust platforms tailored to your startup's needs.",
    features: ["Custom MERN Stack Development", "Responsive Mobile-First Design", "E-commerce Integration", "Performance Optimization"],
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  "ai-seo": {
    title: "AI SEO Services",
    tagline: "Dominate search rankings with Next-Gen Machine Learning.",
    description: "Traditional SEO is no longer enough. We leverage advanced AI tools to analyze search intent, cluster keywords, and predict Google algorithm updates before they happen.",
    features: ["Predictive Keyword Analysis", "AI-Generated Content Strategies", "Automated Competitor Tracking", "Semantic Core Optimization"],
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  "seo": {
    title: "Traditional SEO Services",
    tagline: "Data-backed organic growth for sustainable traffic.",
    description: "Our comprehensive SEO strategy ensures your foundation is solid. From technical audits to high-quality backlink building, we drive real, convertible traffic to your site.",
    features: ["Comprehensive Technical SEO Audits", "On-Page Optimization", "High-Quality Link Building", "Local SEO & GMB Management"],
    color: "text-green-600",
    bg: "bg-green-50"
  },
  "social-media": {
    title: "Social Media Services",
    tagline: "Build a loyal community and engaging brand presence.",
    description: "We turn your social media channels into powerful growth engines. Through creative campaigns and community management, we connect your brand with the right audience.",
    features: ["Cross-Platform Strategy", "Engaging Visual Content Creation", "Community Management", "Paid Social Ad Campaigns"],
    color: "text-pink-600",
    bg: "bg-pink-50"
  },
  "content-writing": {
    title: "Content Writing",
    tagline: "Compelling copy that speaks your brand's unique voice.",
    description: "Words matter. Our expert copywriters craft conversion-focused landing pages, engaging blog posts, and persuasive ad copy that turns visitors into loyal customers.",
    features: ["SEO-Optimized Blog Posts", "Conversion-Focused Copywriting", "Email Newsletter Campaigns", "Brand Voice Development"],
    color: "text-orange-600",
    bg: "bg-orange-50"
  }
};

const ServiceDetail = () => {
  // URL se service parameter nikalna (jaise 'website-development')
  const { serviceId } = useParams();
  
  // Data object se specific service ka data nikalna
  const data = serviceContent[serviceId];

  // Agar URL mein koi aisi service hai jo exist nahi karti
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Service Not Found</h2>
        <Link to="/services">
          <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Services</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-white pt-10">
      
      {/* Dynamic Header Section */}
      <section className={`py-20 md:py-32 ${data.bg} relative overflow-hidden`}>
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <Link to="/services" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all services
          </Link>
          <h1 className={`text-4xl md:text-6xl font-extrabold tracking-tight mb-6 ${data.color}`}>
            {data.title}
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 font-medium">
            {data.tagline}
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Description */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900">Overview</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {data.description}
              </p>
              <div className="pt-6">
                <Link to="/contact">
                  <Button size="lg" className="rounded-full shadow-lg hover:-translate-y-1 transition-all">
                    Get a Quote for this Service
                  </Button>
                </Link>
              </div>
            </div>

            {/* Features List */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">What's Included</h3>
              <ul className="space-y-4">
                {data.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-6 h-6 flex-shrink-0 ${data.color}`} />
                    <span className="text-slate-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default ServiceDetail;