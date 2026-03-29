import { Card, CardContent } from "@/components/ui/card";

const dishes = [
  {
    name: "Chicken Biryani",
    description: "Aromatic basmati rice layered with tender chicken, saffron, and whole spices",
    price: "$16.99",
    emoji: "🍚",
  },
  {
    name: "Seekh Kebab",
    description: "Hand-minced lamb skewers seasoned with fresh herbs and grilled over charcoal",
    price: "$14.99",
    emoji: "🥩",
  },
  {
    name: "Lamb Karahi",
    description: "Succulent lamb cooked in a traditional wok with tomatoes, ginger, and green chilies",
    price: "$19.99",
    emoji: "🍲",
  },
  {
    name: "Gulab Jamun",
    description: "Golden milk dumplings soaked in rose-scented cardamom syrup",
    price: "$6.99",
    emoji: "🧁",
  },
];

const FeaturedDishes = () => (
  <section className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <span className="text-gold font-body tracking-[0.25em] uppercase text-xs">From Our Kitchen</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3">
          Featured <span className="text-primary italic">Dishes</span>
        </h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dishes.map((dish) => (
          <Card key={dish.name} className="bg-background border-border/50 shadow-warm hover:shadow-gold transition-shadow duration-300 overflow-hidden group">
            <CardContent className="p-6 text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{dish.emoji}</div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{dish.name}</h3>
              <p className="text-muted-foreground text-sm font-body mb-4 leading-relaxed">{dish.description}</p>
              <span className="text-gold font-heading font-bold text-lg">{dish.price}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedDishes;
