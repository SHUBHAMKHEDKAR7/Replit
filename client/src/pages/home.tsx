import HeroSection from "@/components/sections/hero-section";
import ProductCategories from "@/components/sections/product-categories";
import AboutSection from "@/components/sections/about-section";
import WhyChooseSection from "@/components/sections/why-choose-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import ContactSection from "@/components/sections/contact-section";

export default function Home() {
  return (
    <div>
      <HeroSection />
      
      {/* Product Showcase */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="https://pixabay.com/get/g9c60b4e6c57bf3e60391c718186546316e3a174fc7fa0a986f25e6e6575ddcac822110b0c7007079016577bd3cea43acd92ffc833742fe677a221c7f5cecc4bf_1280.jpg"
                alt="Submersible pump product showcase"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Premium Quality Pumps for Every Need
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Since our foundation in 2002, Sainath Electricals has specialized in manufacturing high-quality submersible pumps, cables, pipes and starters. We are committed to bringing life-giving water from depths to take your projects to greater heights.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>ISO 9001 Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>ISI Marked Products</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>5-Star Rated Company</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span>23+ Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductCategories />
      <AboutSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
