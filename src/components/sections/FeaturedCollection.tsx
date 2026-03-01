"use client";

import { useState } from "react";
import {
  ArrowRight,
  Clock,
  Star,
  Users,
  Shield,
  Leaf,
  Check,
  Hammer,
  Sparkles,
  Award,
  Truck,
  RefreshCw,
  Gem,
  Factory,
  Palette,
  Ruler,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import heritage_Brass from "@/assets/HeritageBrass.png";
import modern_copper from "@/assets/modern-Copper.png";
import artist_bronze from "@/assets/artisan-Bronze.png";

const FeaturedCollection = () => {
  const [activeStory, setActiveStory] = useState(0);

  const collections = [
    {
      id: 1,
      name: "Heritage Brass Collection",
      tagline: "Timeless elegance crafted in premium brass.",
      description:
        "Each piece in our Heritage Collection is meticulously handcrafted by master artisans using traditional techniques passed down through generations. The warm golden tones of high-quality brass bring unmatched sophistication to your space.",
      cta: "Explore Brass Collection",
      image: heritage_Brass,
      stats: {
        items: 38,
        rating: 4.9,
        sold: "1.2k+",
        premium: true,
      },
      features: [
        "Solid Brass Construction",
        "Hand-Polished Finish",
        "Anti-Tarnish Coating",
        "Lifetime Craftsmanship Warranty",
      ],
      material: "Premium Brass (90% Copper, 10% Zinc)",
      finish: "Polished Gold / Antique Brass",
      origin: "Made in India",
    },
    {
      id: 2,
      name: "Modern Copper Living",
      tagline: "Contemporary designs with warm copper tones.",
      description:
        "Bring warmth and character to modern interiors with our Copper Collection. The natural patina development over time creates unique pieces that tell your story. Perfect for those who appreciate evolving beauty.",
      cta: "Discover Copper",
      image: modern_copper,
      stats: {
        items: 24,
        rating: 4.8,
        sold: "850+",
        premium: false,
      },
      features: [
        "Pure Copper (99% Purity)",
        "Natural Patina Development",
        "Hand-Hammered Details",
        "Food-Safe Interior",
      ],
      material: "Pure Copper (99% Pure)",
      finish: "Natural / Hammered / Polished",
      origin: "Handcrafted in Morocco",
    },
    {
      id: 3,
      name: "Artisan Bronze Collection",
      tagline: "Strength and beauty forged by fire.",
      description:
        "Our Bronze Collection represents the perfect balance of durability and artistry. Each piece is sand-cast and hand-finished by skilled artisans, resulting in unique textures and rich, earthy tones that deepen with time.",
      cta: "View Bronze Collection",
      image: artist_bronze,
      stats: {
        items: 31,
        rating: 4.7,
        sold: "620+",
        premium: true,
      },
      features: [
        "Premium Silicon Bronze",
        "Sand-Cast Technique",
        "Hand-Rubbed Patina",
        "Weather-Resistant",
      ],
      material: "Silicon Bronze (95% Copper, 4% Silicon, 1% Manganese)",
      finish: "Dark Patina / Natural Bronze",
      origin: "Artisan Made in USA",
    },
  ];

  const currentCollection = collections[activeStory];

  const getMaterialIcon = (material: string) => {
    if (material.includes("Brass")) return <Gem className="h-5 w-5" />;
    if (material.includes("Copper")) return <Hammer className="h-5 w-5" />;
    if (material.includes("Bronze")) return <Sparkles className="h-5 w-5" />;
    return <Factory className="h-5 w-5" />;
  };

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 border-amber-600/30 bg-amber-50 px-3 py-1 text-amber-700 dark:border-amber-400/30 dark:bg-amber-950/30 dark:text-amber-400"
          >
            <Factory className="mr-1.5 h-3.5 w-3.5" />
            Master Craftsmanship
          </Badge>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl mb-4">
            Artistry in{" "}
            <span className="text-amber-600 dark:text-amber-400">Messing</span>
          </h2>
          <p className="text-pretty text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover our curated collections of premium brass, copper, and
            bronze creations. Each piece tells a story of traditional
            craftsmanship meeting contemporary design.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual Storytelling - Left Side */}
          <div className="relative">
            {/* Main Collection Image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/20 border border-amber-200/50 dark:border-amber-800/50">
              {/* Actual Collection Image */}
              <Image
                src={currentCollection.image}
                alt={currentCollection.name}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Metallic texture overlay for visual interest */}
              <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.8)_1px,_transparent_1px)] bg-[length:20px_20px] pointer-events-none"></div>

              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/90 via-amber-900/40 to-transparent pointer-events-none"></div>

              {/* Text Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/90 via-amber-900/40 to-transparent p-6 flex flex-col justify-end">
                <div className="text-amber-50">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 text-balance">
                    {currentCollection.name}
                  </h3>
                  <p className="text-base opacity-90">
                    {currentCollection.tagline}
                  </p>
                </div>
              </div>

              {/* Badges */}
              <div className="absolute top-4 right-4 flex gap-2 z-10">
                {currentCollection.stats.premium && (
                  <Badge className="bg-gradient-to-r from-amber-600 to-amber-500 text-white border-0 shadow-lg">
                    <Award className="mr-1 h-3 w-3" />
                    Premium Collection
                  </Badge>
                )}
                <Badge
                  variant="secondary"
                  className="backdrop-blur-sm bg-white/90 text-amber-900 border-0"
                >
                  <Clock className="mr-1 h-3 w-3" />
                  Limited Series
                </Badge>
              </div>
            </div>

            {/* Stats Cards - Metal Industry Specific */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-card border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/50 rounded-lg">
                    <Hammer className="text-amber-700 dark:text-amber-400 h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-foreground">
                      {currentCollection.stats.items}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Artisan Pieces
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-card border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/50 rounded-lg">
                    <Ruler className="text-amber-700 dark:text-amber-400 h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-foreground">
                      {currentCollection.stats.rating}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Craftsmanship Rating
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Material Composition Card */}
            <div className="mt-4 p-4 bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-200 dark:bg-amber-800 rounded-lg">
                  <Palette className="text-amber-800 dark:text-amber-300 h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-amber-800 dark:text-amber-300">
                    {currentCollection.material}
                  </div>
                  <div className="text-xs text-amber-600 dark:text-amber-400">
                    Origin: {currentCollection.origin}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Story Content - Right Side */}
          <div className="space-y-8">
            {/* Collection Selector */}
            <div className="flex flex-wrap gap-2">
              {collections.map((collection, index) => (
                <Button
                  key={collection.id}
                  onClick={() => setActiveStory(index)}
                  variant={activeStory === index ? "default" : "outline"}
                  size="sm"
                  className={`transition-all duration-200 ${
                    activeStory === index
                      ? "bg-amber-600 hover:bg-amber-700 text-white"
                      : "border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-950"
                  }`}
                >
                  {collection.name.split(" ")[0]}
                </Button>
              ))}
            </div>

            {/* Collection Story */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {currentCollection.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {currentCollection.description}
                </p>
              </div>

              {/* Features List - Metal Specific */}
              <div className="grid grid-cols-2 gap-3">
                {currentCollection.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-muted/50 border border-amber-200 dark:border-amber-800 rounded-lg"
                  >
                    <div className="p-1 bg-amber-100 dark:bg-amber-900 rounded">
                      <Check className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Call to Action */}
              <div className="pt-6 border-t border-amber-200 dark:border-amber-800">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xl font-bold text-foreground mb-1">
                      Handcrafted Excellence
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Each piece individually inspected and certified
                    </p>
                  </div>
                  <Button
                    size="lg"
                    className="group bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    <Link
                      href={`/collections/${currentCollection.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {currentCollection.cta}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="pt-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                  <span>Collection Progress</span>
                  <span>
                    {activeStory + 1} of {collections.length}
                  </span>
                </div>
                <div className="h-1.5 bg-amber-200 dark:bg-amber-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-600 rounded-full transition-all duration-500"
                    style={{
                      width: `${((activeStory + 1) / collections.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Craftsmanship Guarantee Banner */}
        <div className="mt-16 p-6 bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-200 dark:bg-amber-800 rounded-full">
                <Shield className="h-5 w-5 text-amber-700 dark:text-amber-400" />
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  Lifetime Guarantee
                </div>
                <div className="text-xs text-muted-foreground">
                  On all brass items
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-200 dark:bg-amber-800 rounded-full">
                <Truck className="h-5 w-5 text-amber-700 dark:text-amber-400" />
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  Free Shipping
                </div>
                <div className="text-xs text-muted-foreground">
                  On orders over $100
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-200 dark:bg-amber-800 rounded-full">
                <RefreshCw className="h-5 w-5 text-amber-700 dark:text-amber-400" />
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  30-Day Returns
                </div>
                <div className="text-xs text-muted-foreground">
                  Hassle-free policy
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-200 dark:bg-amber-800 rounded-full">
                <Wrench className="h-5 w-5 text-amber-700 dark:text-amber-400" />
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  Restoration Service
                </div>
                <div className="text-xs text-muted-foreground">
                  Free consultation
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
