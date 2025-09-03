import { useQuery } from "@tanstack/react-query";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CompanyInfo } from "@shared/schema";
import ContactSection from "@/components/sections/contact-section";

export default function Contact() {
  const { data: company, isLoading } = useQuery<CompanyInfo>({
    queryKey: ["/api/company"],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="animate-pulse space-y-8">
          <div className="h-12 bg-muted rounded w-96 mx-auto"></div>
          <div className="h-6 bg-muted rounded w-64 mx-auto"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-muted rounded-lg"></div>
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-muted rounded w-24"></div>
                    <div className="h-3 bg-muted rounded w-48"></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-96 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="industrial-gradient text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-contact-hero-title">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto" data-testid="text-contact-hero-description">
            Get in touch with our team for all your pump and electrical equipment needs. We're here to help you find the perfect solution.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-card rounded-lg p-6 text-center shadow-sm border border-border hover:shadow-md transition-shadow" data-testid="card-contact-address">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mx-auto mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Visit Us</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-full-address">
                {company ? company.address : "Loading..."}
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 text-center shadow-sm border border-border hover:shadow-md transition-shadow" data-testid="card-contact-phone">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mx-auto mb-4">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-phone-number">
                {company ? company.phone : "Loading..."}
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 text-center shadow-sm border border-border hover:shadow-md transition-shadow" data-testid="card-contact-email">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mx-auto mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
              <p className="text-sm text-muted-foreground break-all" data-testid="text-email-address">
                {company ? company.email : "Loading..."}
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 text-center shadow-sm border border-border hover:shadow-md transition-shadow" data-testid="card-contact-hours">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mx-auto mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Business Hours</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-business-hours">
                {company ? company.businessHours : "Loading..."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form Section */}
      <ContactSection />

      {/* Map Section */}
      {company?.mapUrl && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Find Us on the Map
              </h2>
              <p className="text-xl text-muted-foreground">
                Visit our facility to see our manufacturing process and quality standards firsthand
              </p>
            </div>
            
            <div className="bg-card rounded-lg border border-border overflow-hidden shadow-lg">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d74.5!3d19.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDMwJzAwLjAiTiA3NMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890`}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sainath Electricals Location"
                data-testid="map-main-location"
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us for Service */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Our Service?
            </h2>
            <p className="text-xl text-muted-foreground">
              Experience the difference of working with industry experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <div className="text-center">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mx-auto mb-4">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">24/7 Support</h3>
                <p className="text-muted-foreground">
                  Our technical support team is available round the clock to assist you with any queries or issues.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <div className="text-center">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mx-auto mb-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">On-Site Service</h3>
                <p className="text-muted-foreground">
                  We provide on-site installation, maintenance, and repair services for all our products.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <div className="text-center">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mx-auto mb-4">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Expert Consultation</h3>
                <p className="text-muted-foreground">
                  Get professional advice from our experienced engineers to choose the right pump for your needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
