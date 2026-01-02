import { HeroSection } from "@/components/home/hero-section";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { TrendingProducts } from "@/components/home/trending-products";
import { Testimonials } from "@/components/home/testimonials";
import { FurnitureSuggester } from "@/components/ai/furniture-suggester";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      <div className="bg-secondary">
        <FurnitureSuggester />
      </div>
      <Testimonials />
    </div>
  );
}
