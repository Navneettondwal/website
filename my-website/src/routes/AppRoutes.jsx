import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "@/pages/home/Home";
import About from "@/pages/about/About";
import FAQ from "@/pages/home/FAQ";
import ServicesOverview from "@/pages/home/ServicesOverview";
import Portfolio from "@/pages/portfolio/Portfolio";
import Pricing from "@/pages/pricing/Pricing";
import ServiceDetail from "@/pages/services/ServiceDetail";
import Contact from "@/pages/contact/Contact";

const Blog = () => <div className="p-10 text-2xl font-bold">Blog</div>;

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="services">
                        <Route index element={<ServicesOverview />} />

                        <Route path=":serviceId" element={<ServiceDetail />} />
                    </Route>
                    <Route path="portfolio" element={<Portfolio />} />
                    <Route path="blog" element={<Blog />} />
                    <Route path="pricing" element={<Pricing />} />
                    <Route path="faq" element={<FAQ />} />
                    <Route path="contact" element={<Contact />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default AppRoutes;