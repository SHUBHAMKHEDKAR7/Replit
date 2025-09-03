import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CompanyInfo } from "@shared/schema";

export default function AboutSection() {
  const { data: company, isLoading } = useQuery<CompanyInfo>({
    queryKey: ["/api/company"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mb-4"></div>
            <div className="h-12 bg-muted rounded w-96 mb-6"></div>
            <div className="space-y-4">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!company) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center text-muted-foreground">
            Company information not available
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h3 className="text-sm font-semibold text-secondary uppercase tracking-wide mb-2">
              Who We Are
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-about-title">
              Since our foundation in {company.foundedYear} Sainath has specialized.
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p data-testid="text-about-description">
                Today, {company.name} has established itself as an exclusive manufacturer of high quality submersible pumps, cables, pipes and starters. We have been associated with these field since {company.foundedYear}. This is not the reason why the base and knowledge of submersible pumpset is solid. Continuous field work and desire to satisfy the client.
              </p>
              
              <p>
                Sainath Electricals was established in {company.foundedYear}, since then we are growing in one direction which is upwards and onwards.
              </p>
              
              <p className="font-medium text-primary" data-testid="text-company-vision">
                {company.vision}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary" data-testid="text-years-experience">
                  {company.yearsExperience}
                </div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary" data-testid="text-customers-count">
                  {company.customersCount}
                </div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary" data-testid="text-founded-year">
                  {company.foundedYear}
                </div>
                <div className="text-sm text-muted-foreground">Established</div>
              </div>
            </div>
            
            <Link href="/about" data-testid="link-learn-more">
              <Button className="bg-primary text-primary-foreground px-6 py-3 font-semibold hover:bg-primary/90 transition-colors">
                Learn More About Us
              </Button>
            </Link>
          </div>
          <div className="lg:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1565043666747-69f6646db940?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Manufacturing facility with industrial equipment"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
