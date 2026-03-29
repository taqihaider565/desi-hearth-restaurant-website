import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed & Family",
    text: "Haveli feels like eating at my grandmother's home in Lahore. The biryani is the best we've found outside Pakistan. A true family gem!",
    rating: 5,
  },
  {
    name: "Sarah M.",
    text: "We hosted our daughter's birthday here and the staff went above and beyond. The food was incredible and the atmosphere was so warm.",
    rating: 5,
  },
  {
    name: "James R.",
    text: "I'm not Pakistani but this place converted me. The seekh kebabs and nihari are out of this world. Highly recommend for anyone who loves bold flavors.",
    rating: 5,
  },
  {
    name: "Fatima K.",
    text: "The catering for our wedding was flawless. Over 300 guests and every single person complimented the food. Thank you Haveli!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="py-20 bg-warm-gradient text-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-gold font-body tracking-[0.25em] uppercase text-xs">What People Say</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3">
            Our <span className="text-gold italic">Guests</span> Love Us
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <div className="max-w-2xl mx-auto relative">
          <Card className="bg-cream/5 border-gold/10 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12 text-center">
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-cream/90 font-body text-lg leading-relaxed italic mb-6">
                "{testimonials[current].text}"
              </p>
              <p className="text-gold font-heading font-semibold">{testimonials[current].name}</p>
            </CardContent>
          </Card>

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="p-2 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-cream/20"}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
