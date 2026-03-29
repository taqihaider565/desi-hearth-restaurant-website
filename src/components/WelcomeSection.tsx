import patternBg from "@/assets/pattern-bg.jpg";

const WelcomeSection = () => (
  <section className="relative py-20 overflow-hidden">
    <div className="absolute inset-0 opacity-[0.03]">
      <img src={patternBg} alt="" className="w-full h-full object-cover" loading="lazy" width={512} height={512} />
    </div>
    <div className="container mx-auto px-4 text-center relative z-10">
      <div className="max-w-2xl mx-auto">
        <span className="text-gold font-body tracking-[0.25em] uppercase text-xs">Welcome to Haveli</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-6">
          A Taste of <span className="text-primary italic">Tradition</span>
        </h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
        <p className="text-muted-foreground font-body leading-relaxed">
          At Haveli, we bring the heart of Pakistani cooking to your table. Our chefs use time-honored
          recipes, hand-ground spices, and the freshest ingredients to create dishes that celebrate
          the rich culinary heritage of Pakistan. Whether you're here for a family dinner, a special
          celebration, or a quick lunch, every visit feels like coming home.
        </p>
      </div>
    </div>
  </section>
);

export default WelcomeSection;
