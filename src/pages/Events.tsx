import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import patternBg from "@/assets/pattern-bg.jpg";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const EventsPage = () => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [form, setForm] = useState({ name: "", email: "", phone: "", guests: "", type: "", requests: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Reservation Submitted!", description: "We'll confirm your booking shortly." });
    setForm({ name: "", email: "", phone: "", guests: "", type: "", requests: "" });
    setDate(undefined);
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
          <span className="text-gold font-body tracking-[0.25em] uppercase text-xs">Book Your Experience</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mt-3">
            Events & <span className="text-gold italic">Reservations</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-cream/70 font-body mt-4 max-w-lg mx-auto">
            Reserve a table for your family or book our venue for private events, parties, and celebrations.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-xl">
          <Card className="bg-card border-border/50 shadow-warm">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-6 text-center">
                Make a <span className="text-primary italic">Reservation</span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ev-name" className="font-body text-sm">Full Name</Label>
                    <Input id="ev-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="ev-email" className="font-body text-sm">Email</Label>
                    <Input id="ev-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="mt-1" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ev-phone" className="font-body text-sm">Phone</Label>
                    <Input id="ev-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="ev-guests" className="font-body text-sm">Number of Guests</Label>
                    <Input id="ev-guests" type="number" min="1" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} required className="mt-1" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-body text-sm">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full mt-1 justify-start text-left font-normal", !date && "text-muted-foreground")}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={date} onSelect={setDate} initialFocus className="p-3 pointer-events-auto" disabled={(d) => d < new Date()} />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="font-body text-sm">Event Type</Label>
                    <Select value={form.type} onValueChange={(val) => setForm({ ...form, type: val })}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dinner">Dinner Reservation</SelectItem>
                        <SelectItem value="private">Private Event</SelectItem>
                        <SelectItem value="birthday">Birthday Party</SelectItem>
                        <SelectItem value="corporate">Corporate Event</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="ev-requests" className="font-body text-sm">Special Requests</Label>
                  <Textarea id="ev-requests" value={form.requests} onChange={(e) => setForm({ ...form, requests: e.target.value })} rows={3} className="mt-1" />
                </div>

                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-body text-base">
                  Submit Reservation
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EventsPage;
