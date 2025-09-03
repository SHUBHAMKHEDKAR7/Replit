import { whyChooseFeatures, qualityFeatures } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Tag, 
  Award, 
  Zap, 
  Headphones, 
  VolumeX, 
  Settings, 
  Shield, 
  Star 
} from "lucide-react";

const iconMap = {
  certificate: Tag,
  award: Award,
  zap: Zap,
  headphones: Headphones,
  "volume-x": VolumeX,
  settings: Settings,
  shield: Shield,
  star: Star,
};

export default function WhyChooseSection() {
  return (
    <div>
      {/* Main Why Choose Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-sm font-semibold text-secondary uppercase tracking-wide mb-2">
              Why Choose Sainath?
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-why-choose-title">
              Which is one of India's leading <br />submersible pump manufacturers
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseFeatures.map((feature, index) => (
              <div key={index} className="text-center" data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <img
                  src={feature.imageUrl}
                  alt={feature.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-sm font-semibold text-secondary uppercase tracking-wide mb-2">
              See Green, See Life, Think Sainath
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Salient Features</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualityFeatures.map((feature, index) => {
              const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
              return (
                <Card
                  key={index}
                  className="text-center hover:shadow-md transition-shadow"
                  data-testid={`quality-feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <CardContent className="p-6">
                    <IconComponent className="text-primary text-3xl mb-4 mx-auto" />
                    <h4 className="font-semibold text-foreground mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
