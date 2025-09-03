import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group" data-testid={`card-product-${product.id}`}>
      <div className="relative overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`img-product-${product.id}`}
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-muted-foreground mb-4 line-clamp-3" data-testid={`text-product-description-${product.id}`}>
          {product.description}
        </p>
        
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Power Range:</span>
            <span className="font-medium" data-testid={`text-power-range-${product.id}`}>
              {product.powerRange}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Discharge:</span>
            <span className="font-medium" data-testid={`text-discharge-${product.id}`}>
              {product.dischargeRange}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Head Range:</span>
            <span className="font-medium" data-testid={`text-head-range-${product.id}`}>
              {product.headRange}
            </span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Link href={`/products/${product.id}`} className="flex-1" data-testid={`link-view-details-${product.id}`}>
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          <Link href="/contact" data-testid={`link-get-quote-${product.id}`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Get Quote
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
