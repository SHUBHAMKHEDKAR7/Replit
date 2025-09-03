import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { productCategories } from "@/lib/data";

export default function ProductCategories() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-sm font-semibold text-secondary uppercase tracking-wide mb-2">
            Sainath Products
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pump Solutions <em className="text-primary">You Can Trust</em>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((category) => (
            <Card
              key={category.id}
              className="overflow-hidden hover:shadow-lg transition-shadow group"
              data-testid={`card-category-${category.id}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={category.imageUrl}
                  alt={`${category.name} equipment`}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {category.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {category.description}
                </p>
                <Link
                  href={`/products?category=${category.category}`}
                  className="text-primary font-medium hover:text-primary/80 transition-colors inline-flex items-center"
                  data-testid={`link-category-${category.id}`}
                >
                  Read More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
