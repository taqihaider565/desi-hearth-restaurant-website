import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => (
  <footer id="contact" className="bg-deep-brown text-cream/80">
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-gradient-gold mb-4">Haveli</h3>
          <p className="text-sm leading-relaxed text-cream/60">
            Authentic Pakistani cuisine crafted with love, tradition, and the finest spices.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-cream/50 hover:text-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-cream/50 hover:text-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-cream/50 hover:text-gold transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-gold mb-4 text-lg">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/menu" className="hover:text-gold transition-colors">Menu</Link>
            <Link to="/catering" className="hover:text-gold transition-colors">Catering</Link>
            <Link to="/events" className="hover:text-gold transition-colors">Events</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-gold mb-4 text-lg">Contact</h4>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <span>123 Spice Lane, Lahore District, Houston, TX 77001</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-gold shrink-0" />
              <span>(713) 555-0192</span>
            </div>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-heading text-gold mb-4 text-lg">Hours</h4>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-gold shrink-0" />
              <div>
                <p>Mon–Thu: 11am – 10pm</p>
                <p>Fri–Sat: 11am – 11pm</p>
                <p>Sunday: 12pm – 9pm</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="mt-12 rounded-lg overflow-hidden border border-gold/10 h-48 bg-deep-brown/50 flex items-center justify-center">
        <span className="text-cream/30 font-body text-sm">Map Embed Placeholder</span>
      </div>

      <div className="mt-10 pt-6 border-t border-gold/10 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} Haveli Pakistani Cuisine. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
