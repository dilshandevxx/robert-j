import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { Clients } from '@/components/Clients'
import { WorkGrid } from '@/components/WorkGrid'
import { Awards } from '@/components/Awards'
import { Showreel } from '@/components/Showreel'
import { Testimonials } from '@/components/Testimonials'
import { LatestNews } from '@/components/LatestNews'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Services />
      <Clients />
      <WorkGrid />
      <Awards />
      <Showreel />
      <Testimonials />
      <LatestNews />
      <Footer />
    </main>
  );
}
