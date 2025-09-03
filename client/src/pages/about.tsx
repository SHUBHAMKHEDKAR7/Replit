import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Award, Users, Calendar, Target, Eye, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CompanyInfo } from "@shared/schema";

export default function About() {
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
            <div className="space-y-4">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
            <div className="h-64 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">About Us</h1>
          <p className="text-muted-foreground">Company information not available</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="industrial-gradient text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-about-hero-title">
            About {company.name}
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto" data-testid="text-about-hero-tagline">
            {company.tagline}
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-company-overview-title">
                Who We Are
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p data-testid="text-company-description">
                  Today, {company.name} has established itself as an exclusive manufacturer of high quality submersible pumps, cables, pipes and starters. We have been associated with these field since {company.foundedYear}. This is not the reason why the base and knowledge of submersible pumpset is solid. Continuous field work and desire to satisfy the client.
                </p>
                
                <p>
                  {company.name} was established in {company.foundedYear}, since then we are growing in one direction which is upwards and onwards.
                </p>
                
                <p className="font-medium text-primary" data-testid="text-company-vision-statement">
                  {company.vision}
                </p>
              </div>

              {/* Company Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                <div className="text-center p-6 bg-card rounded-lg border border-border">
                  <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-3xl font-bold text-primary" data-testid="text-years-experience-stat">
                    {company.yearsExperience}
                  </div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center p-6 bg-card rounded-lg border border-border">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-3xl font-bold text-primary" data-testid="text-customers-stat">
                    {company.customersCount}
                  </div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center p-6 bg-card rounded-lg border border-border">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-3xl font-bold text-primary" data-testid="text-founded-stat">
                    {company.foundedYear}
                  </div>
                  <div className="text-sm text-muted-foreground">Established</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1565043666747-69f6646db940?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Manufacturing facility with industrial equipment"
                className="w-full h-auto rounded-lg shadow-lg"
                data-testid="img-company-facility"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-2xl">
                  <Target className="h-6 w-6 text-primary mr-3" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground" data-testid="text-company-mission">
                  {company.mission}
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-2xl">
                  <Eye className="h-6 w-6 text-primary mr-3" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground" data-testid="text-company-vision-detailed">
                  {company.vision}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications & Quality */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Quality & Certifications
            </h2>
            <p className="text-xl text-muted-foreground">
              Our commitment to excellence is backed by industry-recognized certifications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {company.certifications.map((certification, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-md transition-shadow" data-testid={`certification-${index}`}>
                <CardContent className="pt-6">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {certification}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="p-8">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Our Belief</CardTitle>
            </CardHeader>
            <CardContent>
              <blockquote className="text-lg text-muted-foreground text-center italic" data-testid="text-company-belief">
                "A customer is the most important person on our premises. He is not dependent on us. We are dependent on him. He is not an interruption on work, he is the purpose of it. He is not an outsider on our business, but is a part of it. We are not doing him a favour by serving him, he is doing a favour by giving us an opportunity to do so."
              </blockquote>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Our Strength */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Power & Strength
            </h2>
            <p className="text-xl text-muted-foreground">
              What makes us a leader in the submersible pump industry
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent>
                <h3 className="text-xl font-semibold text-foreground mb-4">Latest Machinery</h3>
                <p className="text-muted-foreground">
                  We have all the latest machinery to give accuracy, production and quality. Our team is always committed to provide zero complaint products to our customers.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent>
                <h3 className="text-xl font-semibold text-foreground mb-4">Quality Management</h3>
                <p className="text-muted-foreground">
                  Our company is ISO 9001 certified for quality management. This shows our commitment to provide world class quality products & services using a systems approach to quality management.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent>
                <h3 className="text-xl font-semibold text-foreground mb-4">Expert Team</h3>
                <p className="text-muted-foreground">
                  We have a team of highly experienced and expert personnel including technicians, engineers, quality controllers, sales and marketing personnel, and skilled labor.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent>
                <h3 className="text-xl font-semibold text-foreground mb-4">Zero Defects Philosophy</h3>
                <p className="text-muted-foreground">
                  At the heart of our quest for quality lies the attainment of zero defects, zero breakdowns, zero accidents, and zero losses through optimal resource utilization.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 industrial-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the difference of working with India's trusted pump manufacturer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" data-testid="link-view-products-cta">
              <Button className="bg-accent text-accent-foreground px-8 py-3 text-lg font-semibold hover:bg-accent/90">
                View Our Products
              </Button>
            </Link>
            <Link href="/contact" data-testid="link-contact-us-cta">
              <Button
                variant="outline"
                className="border-2 border-accent-foreground text-accent-foreground px-8 py-3 text-lg font-semibold hover:bg-accent-foreground hover:text-primary"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
