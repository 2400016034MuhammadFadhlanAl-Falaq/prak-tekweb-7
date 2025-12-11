import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PillarsSection from "./components/PillarsSection";
import ScheduleSection from "./components/ScheduleSection";
import ProjectShowcase from "./components/ProjectShowcase";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
    return (
        <div className="font-inter overflow-x-hidden">
            <Navbar />
            <HeroSection />
            <PillarsSection />
            <ScheduleSection />
            <ProjectShowcase />
            <Testimonials />
            <Footer />
        </div>
    );
}
