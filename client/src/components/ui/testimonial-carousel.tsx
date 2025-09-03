import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Testimonial } from "@shared/schema";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const previousTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (testimonials.length === 0) return null;

  return (
    <div className="relative max-w-4xl mx-auto" data-testid="testimonial-carousel">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-8 text-center" data-testid={`testimonial-${index}`}>
                <img
                  src={testimonial.imageUrl}
                  alt={`${testimonial.name} testimonial photo`}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                  data-testid={`testimonial-image-${index}`}
                />
                <h3 className="text-xl font-semibold mb-2" data-testid={`testimonial-name-${index}`}>
                  {testimonial.name}
                </h3>
                <h4 className="text-accent mb-4 font-medium" data-testid={`testimonial-title-${index}`}>
                  {testimonial.title}
                </h4>
                <p className="text-primary-foreground/80" data-testid={`testimonial-content-${index}`}>
                  {testimonial.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Button
        variant="secondary"
        size="icon"
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-accent hover:bg-accent/80 text-accent-foreground"
        onClick={previousTestimonial}
        data-testid="button-prev-testimonial"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-accent hover:bg-accent/80 text-accent-foreground"
        onClick={nextTestimonial}
        data-testid="button-next-testimonial"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
