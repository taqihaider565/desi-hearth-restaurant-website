import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Catering", to: "/catering" },
  { label: "Events", to: "/events" },
  { label: "Testimonials", to: "/#testimonials" },
  { label: "Contact", to: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-deep-brown/95 backdrop-blur-sm border-b border-gold/20">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl md:text-3xl font-heading font-bold text-gradient-gold">
            Haveli
          </span>
          <span className="hidden sm:inline text-xs text-gold/70 font-body tracking-[0.25em] uppercase">
            Pakistani Cuisine
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-body tracking-wide transition-colors hover:text-gold ${
                location.pathname === link.to ? "text-gold" : "text-cream/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/events">
            <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-body rounded-full px-6">
              Reserve a Table
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-cream">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-deep-brown/98 border-t border-gold/10 px-4 pb-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block py-3 text-cream/80 hover:text-gold font-body border-b border-gold/5 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/events" onClick={() => setOpen(false)}>
            <Button variant="default" className="mt-4 w-full bg-primary text-primary-foreground rounded-full">
              Reserve a Table
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
