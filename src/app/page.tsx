import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrackRecordSection } from "@/components/sections/TrackRecordSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ListingsSection } from "@/components/sections/ListingsSection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { VisionSection } from "@/components/sections/VisionSection";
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
      <TrackRecordSection />
      <AboutSection />
      <ListingsSection />
      <HeritageSection />
      <ServicesSection />
      <VisionSection />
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
