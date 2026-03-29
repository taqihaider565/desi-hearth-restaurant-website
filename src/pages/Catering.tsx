import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import patternBg from "@/assets/pattern-bg.jpg";

const packages = [
  {
    name: "Dawat Package",
    description: "Perfect for intimate gatherings of 20–50 guests",
    includes: ["3 Curry Options", "Biryani", "Naan & Raita", "1 Dessert", "Drinks"],
    price: "From $25/person",
  },
  {
    name: "Shahi Package",
    description: "Ideal for weddings and large celebrations of 50–200 guests",
    includes: ["5 Curry Options", "2 Biryani Types", "BBQ Platter", "Naan, Raita & Salad", "2 Desserts", "Drinks & Chai"],
    price: "From $35/person",
  },
  {
    name: "Corporate Package",
    description: "Professional catering for meetings and events",
    includes: ["Buffet Style Service", "3 Mains", "Rice", "Bread", "1 Dessert", "Tea & Coffee"],
    price: "From $20/person",
  },
];

const CateringPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", guests: "", details: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Inquiry Received!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", phone: "", guests: "", details: "" });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-warm-gradient text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]">
          <img src={patternBg} alt="" className="w-full h-full object-cover" loading="lazy" width={512} height={512} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="text-gold font-body tracking-[0.25em] uppercase text-xs">Celebrate With Us</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mt-3">
            Catering <span className="text-gold italic">Services</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-cream/70 font-body mt-4 max-w-lg mx-auto">
            From weddings to corporate events, bring the authentic taste of Haveli to your celebrations.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-center text-foreground mb-10">
            Our <span className="text-primary italic">Packages</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {packages.map((pkg) => (
              <Card key={pkg.name} className="bg-card border-border/50 shadow-warm hover:shadow-gold transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">{pkg.name}</h3>
                  <p className="text-muted-foreground text-sm font-body mb-4">{pkg.description}</p>
                  <ul className="space-y-1.5 mb-5">
                    {pkg.includes.map((item) => (
                      <li key={item} className="text-sm font-body text-foreground/80 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-gold font-heading font-bold text-lg">{pkg.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Inquiry Form */}
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-heading font-bold text-center text-foreground mb-8">
              Request a <span className="text-primary italic">Quote</span>
            </h2>
            <Card className="bg-card border-border/50 shadow-warm">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cat-name" className="font-body text-sm">Name</Label>
                      <Input id="cat-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="cat-email" className="font-body text-sm">Email</Label>
                      <Input id="cat-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="mt-1" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cat-phone" className="font-body text-sm">Phone</Label>
                      <Input id="cat-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="cat-guests" className="font-body text-sm">Expected Guests</Label>
                      <Input id="cat-guests" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="cat-details" className="font-body text-sm">Event Details & Special Requests</Label>
                    <Textarea id="cat-details" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} rows={4} className="mt-1" />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-body">
                    Submit Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CateringPage;
