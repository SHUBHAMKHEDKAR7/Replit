import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative industrial-gradient text-primary-foreground py-20 lg:py-32 hero-pattern">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
          alt="Industrial pumping equipment"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
            SAINATH KA HATH...<br />
            <span className="text-accent">QUALITY KE SATH</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90" data-testid="text-hero-description">
            Submersible pumps can be described as India's proven reliable pumping source for your water, oil, chemical and other lubricants supply. Submersible pumps can be applied for use in household, commercial buildings, hospitals, high-rise, drainage and agricultural water supply.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" data-testid="link-view-products">
              <Button className="bg-accent text-accent-foreground px-8 py-3 text-lg font-semibold hover:bg-accent/90 transition-colors">
                View Products
              </Button>
            </Link>
            <Link href="/contact" data-testid="link-get-quote-hero">
              <Button
                variant="outline"
                className="border-2 border-accent-foreground text-accent-foreground px-8 py-3 text-lg font-semibold hover:bg-accent-foreground hover:text-primary transition-colors"
              >
                Get Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
