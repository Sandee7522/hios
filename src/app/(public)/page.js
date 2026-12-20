import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import About from '@/components/landing/About'
import Programs from '@/components/landing/Programs'
import WhyChooseUs from '@/components/landing/WhyChooseUs'
import Impact from '@/components/landing/Impact'
import MentorsSection from '@/components/landing/MentorsSection'
import Testimonials from '@/components/landing/Testimonials'
import FaqSection from '@/components/landing/FaqSection'
import CallToAction from '@/components/landing/CallToAction'
import { FAQPageSchema } from '@/components/seo/JsonLd'
import { faqs } from '@/data/faqs'

export default function Home() {
  return (
    <div className="velhu-shell text-foreground">
      <FAQPageSchema faqs={faqs} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <WhyChooseUs />
        <Impact />
        <MentorsSection />
        <Testimonials />
        <FaqSection />
        <CallToAction />
      </main>
    </div>
  )
}
