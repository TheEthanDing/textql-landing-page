import {
  Navbar,
  Hero,
  Problem,
  Pillars,
  Features,
  Enterprise,
  CTA,
  Footer,
} from '@/components/sections';

/**
 * Home Page - Dieter Rams style
 *
 * All original content preserved
 * Restyled with massive whitespace, neumorphic elements, asymmetric layouts
 */

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <Pillars />
      <Features />
      <Enterprise />
      <CTA />
      <Footer />
    </main>
  );
}
