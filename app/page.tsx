import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/home/hero"
import { NewsSection } from "@/components/home/news-section"
import { FeaturesSection } from "@/components/home/features-section"
import { CallToAction } from "@/components/home/call-to-action"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturesSection />
        <NewsSection />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
