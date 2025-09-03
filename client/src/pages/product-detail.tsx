import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Check, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Product } from "@shared/schema";

interface ProductDetailProps {
  params: { id: string };
}

export default function ProductDetail({ params }: ProductDetailProps) {
  const { data: product, isLoading, error } = useQuery<Product>({
    queryKey: ["/api/products", params.id],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-64 mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="h-96 bg-muted rounded"></div>
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The requested product could not be found.</p>
          <Link href="/products">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/products" className="inline-flex items-center text-primary hover:text-primary/80 mb-8" data-testid="link-back-to-products">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Product Image */}
        <div>
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-auto rounded-lg shadow-lg"
            data-testid="img-product-detail"
          />
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <Badge variant="secondary" className="mb-2" data-testid="text-product-category">
              {product.category.replace(/-/g, ' ').toUpperCase()}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-product-name">
              {product.name}
            </h1>
            <p className="text-lg text-muted-foreground mb-6" data-testid="text-product-description">
              {product.description}
            </p>
          </div>

          {/* Quick Specifications */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Quick Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-foreground">Power Range:</span>
                  <p className="text-muted-foreground" data-testid="text-spec-power">{product.powerRange}</p>
                </div>
                <div>
                  <span className="font-medium text-foreground">Discharge:</span>
                  <p className="text-muted-foreground" data-testid="text-spec-discharge">{product.dischargeRange}</p>
                </div>
                <div>
                  <span className="font-medium text-foreground">Head Range:</span>
                  <p className="text-muted-foreground" data-testid="text-spec-head">{product.headRange}</p>
                </div>
                <div>
                  <span className="font-medium text-foreground">Speed:</span>
                  <p className="text-muted-foreground" data-testid="text-spec-speed">{product.speed}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="flex-1" data-testid="link-get-quote-detail">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Get Quote for This Product
              </Button>
            </Link>
            <Button variant="outline" className="flex-1" data-testid="button-call-now">
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </Button>
          </div>
        </div>
      </div>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="features" className="w-full" data-testid="product-detail-tabs">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
          <TabsTrigger value="features" data-testid="tab-features">Features</TabsTrigger>
          <TabsTrigger value="applications" data-testid="tab-applications">Applications</TabsTrigger>
          <TabsTrigger value="specifications" data-testid="tab-specifications">Specifications</TabsTrigger>
          <TabsTrigger value="construction" data-testid="tab-construction">Construction</TabsTrigger>
        </TabsList>
        
        <TabsContent value="features" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3" data-testid={`feature-${index}`}>
                    <Check className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.applications.map((application, index) => (
                  <div key={index} className="flex items-center space-x-3" data-testid={`application-${index}`}>
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>{application}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="specifications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Technical Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], index) => (
                      <tr key={index} className="border-b border-border" data-testid={`spec-row-${index}`}>
                        <td className="py-3 px-4 font-medium text-foreground bg-muted/30 w-1/3">
                          {key}
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="construction" className="mt-6">
          <div className="space-y-6">
            {Object.entries(product.materialConstruction).map(([section, materials]) => (
              <Card key={section}>
                <CardHeader>
                  <CardTitle>Material of Construction - {section}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <tbody>
                        {Object.entries(materials).map(([part, material], index) => (
                          <tr key={index} className="border-b border-border" data-testid={`construction-${section}-${index}`}>
                            <td className="py-3 px-4 font-medium text-foreground bg-muted/30 w-1/3">
                              {part}
                            </td>
                            <td className="py-3 px-4 text-muted-foreground">
                              {material}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
