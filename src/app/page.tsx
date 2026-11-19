import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ListingsSection } from "@/components/sections/ListingsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { PerspectiveSection } from "@/components/sections/PerspectiveSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { OffPlanSection } from "@/components/sections/OffPlanSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { SellSection } from "@/components/sections/SellSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative bg-ink">
      <Header />
      <HeroSection />
      <AboutSection />
      <ListingsSection />
      <ServicesSection />
      <VisionSection />
      <PerspectiveSection />
      <TestimonialSection />
      <OffPlanSection />
      <VideoSection />
      <SellSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
