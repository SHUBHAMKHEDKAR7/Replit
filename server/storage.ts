import { type User, type InsertUser, type Product, type InsertProduct, type Testimonial, type InsertTestimonial, type Quote, type InsertQuote, type CompanyInfo, type InsertCompanyInfo } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  getQuotes(): Promise<Quote[]>;
  createQuote(quote: InsertQuote): Promise<Quote>;
  
  getCompanyInfo(): Promise<CompanyInfo>;
  createOrUpdateCompanyInfo(info: InsertCompanyInfo): Promise<CompanyInfo>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private testimonials: Map<string, Testimonial>;
  private quotes: Map<string, Quote>;
  private companyInfo: CompanyInfo | null;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.testimonials = new Map();
    this.quotes = new Map();
    this.companyInfo = null;
    this.initializeData();
  }

  private initializeData() {
    // Initialize company info
    const companyId = randomUUID();
    this.companyInfo = {
      id: companyId,
      name: "Sainath Electricals and Hardware",
      tagline: "SAINATH KA HATH... QUALITY KE SATH",
      foundedYear: 2002,
      yearsExperience: "23+",
      customersCount: "50,000+",
      address: "Motinagar, Kolpewadi, Sub dist - Kopargaon, Dist - Ahilyanagar",
      phone: "9881801603",
      email: "sainathelectricals9881801603@gmail.com",
      businessHours: "9 AM to 9 PM (everyday)",
      mapUrl: "https://maps.app.goo.gl/RHtarvqaWcdUg6iW6",
      mission: "We are committed to manufacture products complying with the best quality standards of the world. We strive to create an environment that nurtures youth and nurtures the experienced on the bedrock of ethics.",
      vision: "Water is the lifeline of India. We are committed to bring this life-giving water from depths to take the nation to greater heights with our renowned brand, Sainath Electricals and Hardware.",
      certifications: ["ISO 9001:2015 Certified", "ISI Marked Products", "Five Star Rated Company"]
    };

    // Initialize products
    const products: InsertProduct[] = [
      {
        name: "Openwell Pumpset",
        category: "openwell",
        description: "High-quality openwell pumpsets designed for surface water pumping applications with excellent performance and durability.",
        features: [
          "Superior hydraulic design",
          "Corrosion resistant materials",
          "Easy maintenance",
          "High efficiency motor"
        ],
        applications: ["Surface water pumping", "Irrigation", "Water supply", "Industrial applications"],
        specifications: {
          "Power Range": "1 HP to 25 HP",
          "Discharge Range": "Up to 2000 LPM",
          "Head Range": "Up to 100 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Pump Body": {
            "Casing": "Cast Iron FG 200 As per IS:210",
            "Impeller": "Cast Iron FG 200 As per IS:210",
            "Shaft": "Stainless Steel 410 As per IS:1570"
          }
        },
        imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        powerRange: "1 HP to 25 HP",
        dischargeRange: "Up to 2000 LPM",
        headRange: "Up to 100 MTR",
        speed: "2880 RPM",
        version: "Single Phase & Three Phase"
      },
      {
        name: "Vertical Openwell Pumpset",
        category: "vertical-openwell",
        description: "Vertical openwell pumpsets for deep well applications with robust construction and reliable performance.",
        features: [
          "Vertical design for deep wells",
          "Heavy duty construction",
          "Low maintenance",
          "Weather resistant"
        ],
        applications: ["Deep well pumping", "Borewell applications", "Industrial water supply", "Municipal water systems"],
        specifications: {
          "Power Range": "2 HP to 50 HP",
          "Discharge Range": "Up to 3000 LPM",
          "Head Range": "Up to 150 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Motor": {
            "Frame": "Cast Iron FG 200",
            "Rotor": "Copper Die Cast",
            "Bearing": "Single Row Deep Groove Ball Bearing"
          }
        },
        imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        powerRange: "2 HP to 50 HP",
        dischargeRange: "Up to 3000 LPM",
        headRange: "Up to 150 MTR",
        speed: "2880 RPM",
        version: "Three Phase"
      },
      {
        name: "V3 Submersible Pumpset",
        category: "v3-submersible",
        description: "Compact V3 submersible pumpsets for residential and light commercial applications with energy-efficient operation.",
        features: [
          "Compact design",
          "Energy efficient",
          "Low noise operation",
          "Easy installation"
        ],
        applications: ["Domestic water supply", "Small bore wells", "Garden irrigation", "Small commercial buildings"],
        specifications: {
          "Power Range": "0.5 HP to 2 HP",
          "Discharge Range": "Up to 200 LPM",
          "Head Range": "Up to 200 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Motor": {
            "Shaft": "SS 431/410 As per IS:1570",
            "Bearing Bush": "Leaded Bronze (LTB-4)",
            "Rotor": "Copper Rotor"
          },
          "Pump": {
            "Impeller": "Glass filled engineered polymers",
            "Stage Casting": "Glass filled engineered polymers",
            "Pump Shaft": "SS 410 As per IS:1570"
          }
        },
        imageUrl: "https://pixabay.com/get/g72c8294c6ae3cb171631cfbadd22d5e3e75cf24811feb086f3d4e22bdfcdea1bac47cdce66ead4d2aa892866630c200c9d1dd596aa1bb7c8f055ef36379ede0b_1280.jpg",
        powerRange: "0.5 HP to 2 HP",
        dischargeRange: "Up to 200 LPM",
        headRange: "Up to 200 MTR",
        speed: "2880 RPM",
        version: "Single Phase"
      },
      {
        name: "V4 Submersible Pumpset",
        category: "v4-submersible",
        description: "Premium V4 submersible pumpsets with advanced features for domestic and commercial water supply applications.",
        features: [
          "Dynamic balanced rotating parts for minimum noise and vibration",
          "Starts easily at low voltage",
          "Accurately machined on CNC machine for reliable performance",
          "Long service life"
        ],
        applications: ["Domestic", "Water supply in commercial establishment", "Water supply from borewell", "Small farms & garden, solar pumping system"],
        specifications: {
          "Power Range": "0.5HP To 3HP Single Phase, 1.0HP To 7.5HP Three Phase",
          "Discharge Range": "Up to 350 LPM",
          "Head Range": "Up to 350 MTR",
          "Speed": "2880 RPM",
          "Version": "180-230Volts, 50HZ, A/C-1Phase & 350-415Volts, 50HZ, A/C-3Phase"
        },
        materialConstruction: {
          "Motor": {
            "Shaft": "SS 431/410 As per IS:1570",
            "Bearing Bus": "Leaded Bronze (LTB-4) As per IS:318",
            "Thrust Bearing": "Carbon",
            "Casting Parts": "CI FG 200 As per IS:210",
            "Rotor": "Copper Rotor",
            "Stamping": "Silicon Steel As per IS:648",
            "Stator Shell": "SS 202 As per IS:6911",
            "Winding Wire": "EC Copper (99.96%) As per IS:613"
          },
          "Pump": {
            "Impeller": "Glass filled engineered polymers",
            "Sleeve": "SS 410 As per IS:1570 with hard chrome plating",
            "Stage Casting": "Glass filled engineered polymers",
            "Pump Shaft": "SS 410 As per IS:1570",
            "Casting Part": "CI FG 200 As per IS:210",
            "Bush": "Leaded bronze (LTB-4) As per IS:318",
            "Diffuser": "Glass filled engineered polymers"
          }
        },
        imageUrl: "https://pixabay.com/get/g9c60b4e6c57bf3e60391c718186546316e3a174fc7fa0a986f25e6e6575ddcac822110b0c7007079016577bd3cea43acd92ffc833742fe677a221c7f5cecc4bf_1280.jpg",
        powerRange: "0.5HP To 7.5HP",
        dischargeRange: "Up to 350 LPM",
        headRange: "Up to 350 MTR",
        speed: "2880 RPM",
        version: "Single Phase & Three Phase"
      },
      {
        name: "V5 Submersible Pumpset",
        category: "v5-submersible",
        description: "Advanced V5 submersible pumpsets for medium to high flow applications with superior performance and reliability.",
        features: [
          "High flow capacity",
          "Robust construction",
          "Superior materials",
          "Enhanced durability"
        ],
        applications: ["Medium bore wells", "Commercial water supply", "Industrial applications", "High-rise buildings"],
        specifications: {
          "Power Range": "3 HP to 10 HP",
          "Discharge Range": "Up to 500 LPM",
          "Head Range": "Up to 400 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Motor": {
            "Shaft": "SS 431/410 As per IS:1570",
            "Rotor": "Copper Die Cast",
            "Winding": "Copper Wire 99.96%"
          }
        },
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        powerRange: "3 HP to 10 HP",
        dischargeRange: "Up to 500 LPM",
        headRange: "Up to 400 MTR",
        speed: "2880 RPM",
        version: "Three Phase"
      },
      {
        name: "V6 to V7 Submersible Pumpset",
        category: "v6-v7-submersible",
        description: "Heavy-duty V6-V7 submersible pumpsets for industrial and high-capacity water supply applications.",
        features: [
          "Heavy duty design",
          "High capacity pumping",
          "Industrial grade materials",
          "Continuous operation capability"
        ],
        applications: ["Industrial water supply", "Large bore wells", "Municipal water systems", "Heavy-duty applications"],
        specifications: {
          "Power Range": "7.5 HP to 25 HP",
          "Discharge Range": "Up to 1000 LPM",
          "Head Range": "Up to 500 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Motor": {
            "Frame": "Cast Iron Heavy Duty",
            "Rotor": "Copper Die Cast",
            "Bearing": "Heavy Duty Ball Bearing"
          }
        },
        imageUrl: "https://images.unsplash.com/photo-1565043666747-69f6646db940?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        powerRange: "7.5 HP to 25 HP",
        dischargeRange: "Up to 1000 LPM",
        headRange: "Up to 500 MTR",
        speed: "2880 RPM",
        version: "Three Phase"
      },
      {
        name: "V8 Submersible Pumpset",
        category: "v8-submersible",
        description: "Premium V8 submersible pumpsets for the most demanding applications with maximum efficiency and performance.",
        features: [
          "Maximum efficiency design",
          "Premium grade materials",
          "Advanced hydraulic design",
          "Superior performance"
        ],
        applications: ["High-capacity industrial applications", "Deep bore wells", "Large municipal systems", "Critical applications"],
        specifications: {
          "Power Range": "10 HP to 50 HP",
          "Discharge Range": "Up to 1500 LPM",
          "Head Range": "Up to 600 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Motor": {
            "Frame": "Premium Cast Iron",
            "Rotor": "Premium Copper Die Cast",
            "Insulation": "Class F"
          }
        },
        imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        powerRange: "10 HP to 50 HP",
        dischargeRange: "Up to 1500 LPM",
        headRange: "Up to 600 MTR",
        speed: "2880 RPM",
        version: "Three Phase"
      },
      {
        name: "Domestic Series Pumpset",
        category: "domestic-series",
        description: "Specially designed domestic series pumpsets for household water supply with reliable and quiet operation.",
        features: [
          "Household friendly design",
          "Quiet operation",
          "Easy maintenance",
          "Compact size"
        ],
        applications: ["Home water supply", "Overhead tank filling", "Garden irrigation", "Small residential buildings"],
        specifications: {
          "Power Range": "0.5 HP to 3 HP",
          "Discharge Range": "Up to 300 LPM",
          "Head Range": "Up to 250 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Pump": {
            "Body": "Cast Iron",
            "Impeller": "Engineered Polymers",
            "Shaft": "Stainless Steel"
          }
        },
        imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        powerRange: "0.5 HP to 3 HP",
        dischargeRange: "Up to 300 LPM",
        headRange: "Up to 250 MTR",
        speed: "2880 RPM",
        version: "Single Phase"
      },
      {
        name: "Centrifugal Monoblock Pumpset",
        category: "centrifugal-monoblock",
        description: "Efficient centrifugal monoblock pumpsets for surface water pumping with compact design and high performance.",
        features: [
          "Monoblock design",
          "Self-priming capability",
          "High efficiency",
          "Low maintenance"
        ],
        applications: ["Surface water pumping", "Irrigation", "Water transfer", "Pressure boosting"],
        specifications: {
          "Power Range": "0.5 HP to 15 HP",
          "Discharge Range": "Up to 1200 LPM",
          "Head Range": "Up to 80 MTR",
          "Speed": "2880 RPM"
        },
        materialConstruction: {
          "Pump": {
            "Casing": "Cast Iron FG 200",
            "Impeller": "Cast Iron FG 200",
            "Mechanical Seal": "Carbon vs Ceramic"
          }
        },
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        powerRange: "0.5 HP to 15 HP",
        dischargeRange: "Up to 1200 LPM",
        headRange: "Up to 80 MTR",
        speed: "2880 RPM",
        version: "Single Phase & Three Phase"
      }
    ];

    products.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { ...product, id, createdAt: new Date() });
    });

    // Initialize testimonials
    const testimonials: InsertTestimonial[] = [
      {
        name: "Rajesh Kumar",
        title: "Great pump at a reasonable price and very durable!",
        content: "The Sainath V4 pump has been running flawlessly in our factory for over 3 years. Excellent build quality and the after-sales service is prompt. Highly recommended for industrial applications.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        name: "Priya Sharma",
        title: "Perfect solution for our agricultural needs!",
        content: "We installed Sainath pumps for our drip irrigation system. The efficiency is remarkable and has significantly reduced our electricity costs. The team provided excellent technical guidance.",
        imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b332c5a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        name: "Amit Patel",
        title: "Reliable performance for our commercial complex!",
        content: "Sainath pumps have been powering the water systems in our commercial complex for 5 years without any major issues. Quality products with competitive pricing.",
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        name: "Sunita Devi",
        title: "Excellent service and product quality!",
        content: "We are using Sainath submersible pump for the last 4 years for our home water supply. Never faced any problem. Very satisfied with the performance and durability.",
        imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        name: "Vikram Singh",
        title: "Best choice for agricultural applications!",
        content: "Being a farmer, I needed a reliable pump for irrigation. Sainath V6 pump has exceeded my expectations with its performance and fuel efficiency. Great product!",
        imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      }
    ];

    testimonials.forEach(testimonial => {
      const id = randomUUID();
      this.testimonials.set(id, { ...testimonial, id, createdAt: new Date() });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id, createdAt: new Date() };
    this.products.set(id, product);
    return product;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { ...insertTestimonial, id, createdAt: new Date() };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async getQuotes(): Promise<Quote[]> {
    return Array.from(this.quotes.values());
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const id = randomUUID();
    const quote: Quote = { ...insertQuote, id, status: "pending", createdAt: new Date() };
    this.quotes.set(id, quote);
    return quote;
  }

  async getCompanyInfo(): Promise<CompanyInfo> {
    if (!this.companyInfo) {
      throw new Error("Company info not initialized");
    }
    return this.companyInfo;
  }

  async createOrUpdateCompanyInfo(insertInfo: InsertCompanyInfo): Promise<CompanyInfo> {
    const id = this.companyInfo?.id || randomUUID();
    this.companyInfo = { ...insertInfo, id };
    return this.companyInfo;
  }
}

export const storage = new MemStorage();
