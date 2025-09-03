import { useQuery } from "@tanstack/react-query";
import { Testimonial } from "@shared/schema";
import TestimonialCarousel from "@/components/ui/testimonial-carousel";

export default function TestimonialsSection() {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  if (isLoading) {
    return (
      <section className="py-16 industrial-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">
              Testimonials
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-8 text-center">
                <div className="w-20 h-20 bg-muted/20 rounded-full mx-auto mb-4"></div>
                <div className="h-6 bg-muted/20 rounded w-48 mx-auto mb-2"></div>
                <div className="h-4 bg-muted/20 rounded w-64 mx-auto mb-4"></div>
                <div className="h-4 bg-muted/20 rounded w-full mb-2"></div>
                <div className="h-4 bg-muted/20 rounded w-3/4 mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!testimonials || testimonials.length === 0) {
    return (
      <section className="py-16 industrial-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-primary-foreground/60">No testimonials available</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 industrial-gradient text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">
            Testimonials
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
        </div>
        <TestimonialCarousel testimonials={testimonials} />
      </div>
    </section>
  );
}
