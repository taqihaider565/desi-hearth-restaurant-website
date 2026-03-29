import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WelcomeSection from "@/components/WelcomeSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <WelcomeSection />
    <FeaturedDishes />
    <TestimonialsSection />
    <Footer />
  </div>
);

export default Index;
