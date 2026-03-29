import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroDining from "@/assets/hero-dining.jpg";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
    <img
      src={heroDining}
      alt="Pakistani family-style dining table with biryani, kebabs, curries, and naan"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/70 via-deep-brown/50 to-deep-brown/80" />
    
    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in-up">
      <p className="text-gold font-body tracking-[0.3em] uppercase text-sm mb-4">
        Authentic Pakistani Cuisine
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-cream mb-6 leading-tight">
        Where Every Meal{" "}
        <span className="text-gradient-gold italic">Feels Like Home</span>
      </h1>
      <p className="text-cream/70 font-body text-lg md:text-xl mb-10 max-w-xl mx-auto">
        Experience the warmth of Pakistani hospitality with recipes passed down through generations.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/events">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-10 text-base font-body shadow-gold">
            Reserve a Table
          </Button>
        </Link>
        <Link to="/menu">
          <Button size="lg" variant="outline" className="border-gold/50 text-gold hover:bg-gold/10 rounded-full px-10 text-base font-body">
            View Menu
          </Button>
        </Link>
      </div>
    </div>
  </section>
);

export default HeroSection;
