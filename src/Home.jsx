import Navbar from ".src/components/Navbar";
import HeroSection from ".src/components/HeroSection";
import PillarsSection from ".src/components/PillarsSection";
import ScheduleSection from ".src/components/ScheduleSection";
import ProjectShowcase from ".src/components/ProjectShowcase";
import Testimonials from ".src/components/Testimonials";
import Footer from ".src/components/Footer";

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
