import { Link } from "wouter";
import { Wrench, Facebook, Twitter, Linkedin, Youtube, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact" },
  ];

  const products = [
    { name: "V3 Submersible Pumps", href: "/products?category=v3-submersible" },
    { name: "V4 Submersible Pumps", href: "/products?category=v4-submersible" },
    { name: "V5 Submersible Pumps", href: "/products?category=v5-submersible" },
    { name: "V6-V8 Submersible Pumps", href: "/products?category=v6-v7-submersible" },
    { name: "Openwell Pumps", href: "/products?category=openwell" },
  ];

  return (
    <footer className="industrial-gradient text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Wrench className="text-accent text-2xl" />
              <span className="text-xl font-bold">Sainath Electricals</span>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Leading manufacturer of high-quality submersible pumps, electrical equipment, and hardware solutions since 2002.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                data-testid="link-youtube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-accent transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Products</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              {products.map((product) => (
                <li key={product.name}>
                  <Link
                    href={product.href}
                    className="hover:text-accent transition-colors"
                    data-testid={`footer-product-${product.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-accent" />
                <span data-testid="text-phone">9881801603</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-accent" />
                <span data-testid="text-email">sainathelectricals9881801603@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-accent mt-1" />
                <span data-testid="text-address">
                  Motinagar, Kolpewadi<br />
                  Sub dist - Kopargaon<br />
                  Dist - Ahilyanagar
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            &copy; 2024 Sainath Electricals and Hardware. All rights reserved. | 
            <span className="text-accent"> See Green, See Life, Think Sainath</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
