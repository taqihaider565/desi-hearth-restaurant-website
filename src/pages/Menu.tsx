import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import patternBg from "@/assets/pattern-bg.jpg";

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  title: string;
  emoji: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: "BBQ & Grills",
    emoji: "🔥",
    items: [
      { name: "Seekh Kebab", description: "Charcoal-grilled minced lamb skewers with fresh herbs", price: "$14.99" },
      { name: "Chicken Tikka", description: "Tender marinated chicken pieces grilled in tandoor", price: "$13.99" },
      { name: "Lamb Chops", description: "Juicy lamb chops marinated in yogurt and spices", price: "$18.99" },
      { name: "Malai Boti", description: "Creamy marinated chicken grilled to golden perfection", price: "$14.99" },
      { name: "Fish Tikka", description: "Fresh fish fillets with a tangy spice rub, flame-grilled", price: "$16.99" },
    ],
  },
  {
    title: "Curries",
    emoji: "🍲",
    items: [
      { name: "Chicken Karahi", description: "Wok-cooked chicken with tomatoes, ginger, and green chilies", price: "$16.99" },
      { name: "Lamb Korma", description: "Slow-cooked lamb in a velvety cashew and yogurt sauce", price: "$19.99" },
      { name: "Nihari", description: "Overnight slow-cooked beef stew, rich with bone marrow", price: "$18.99" },
      { name: "Butter Chicken", description: "Creamy tomato-based curry with tender chicken pieces", price: "$15.99" },
      { name: "Palak Paneer", description: "Fresh spinach curry with homemade cottage cheese", price: "$13.99" },
    ],
  },
  {
    title: "Biryani & Rice",
    emoji: "🍚",
    items: [
      { name: "Chicken Biryani", description: "Layered aromatic rice with chicken, saffron, and whole spices", price: "$16.99" },
      { name: "Mutton Biryani", description: "Premium goat meat biryani, Hyderabadi style", price: "$19.99" },
      { name: "Vegetable Pulao", description: "Fragrant basmati rice with seasonal vegetables", price: "$12.99" },
    ],
  },
  {
    title: "Desserts",
    emoji: "🍮",
    items: [
      { name: "Gulab Jamun", description: "Golden milk dumplings in rose-cardamom syrup", price: "$6.99" },
      { name: "Kheer", description: "Creamy rice pudding with pistachios and saffron", price: "$7.99" },
      { name: "Ras Malai", description: "Soft paneer discs in sweetened, cardamom-infused milk", price: "$8.99" },
      { name: "Jalebi", description: "Crispy, syrup-soaked spirals served warm", price: "$5.99" },
    ],
  },
];

const MenuPage = () => (
  <div className="min-h-screen">
    <Navbar />
    {/* Hero */}
    <section className="relative pt-28 pb-16 bg-warm-gradient text-cream overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]">
        <img src={patternBg} alt="" className="w-full h-full object-cover" loading="lazy" width={512} height={512} />
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <span className="text-gold font-body tracking-[0.25em] uppercase text-xs">Explore</span>
        <h1 className="text-4xl md:text-5xl font-heading font-bold mt-3">
          Our <span className="text-gold italic">Menu</span>
        </h1>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        <p className="text-cream/70 font-body mt-4 max-w-lg mx-auto">
          From sizzling BBQ to aromatic biryanis, every dish is crafted with passion and the finest ingredients.
        </p>
      </div>
    </section>

    {/* Menu Categories */}
    <section className="py-16">
      <div className="container mx-auto px-4">
        {menuData.map((category) => (
          <div key={category.title} className="mb-16 last:mb-0">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl">{category.emoji}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{category.title}</h2>
              <div className="flex-1 h-px bg-border ml-4" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {category.items.map((item) => (
                <Card key={item.name} className="bg-card border-border/50 shadow-warm hover:shadow-gold transition-shadow duration-300">
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-heading font-semibold text-foreground">{item.name}</h3>
                      <span className="text-gold font-heading font-bold shrink-0 ml-3">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm font-body leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    <Footer />
  </div>
);

export default MenuPage;
