import { LoadingScreen } from "@/components/loading-screen"
import { CustomCursor } from "@/components/custom-cursor"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { ProcessSection } from "@/components/process-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Navigation />
          <main>
            <HeroSection />
            <ServicesSection />
            <AboutSection />
            <ProcessSection />
            <TechStackSection />
            <TestimonialsSection />
            <CTASection />
          </main>
          <Footer />
        </div>
      </div>
    </>
  )
}
