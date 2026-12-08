import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../sections/Hero";
import TrustBand from "../sections/TrustBand";
import Positioning from "../sections/Positioning";
import Numbers from "../sections/Numbers";
import Services from "../sections/Services";
import Differentiators from "../sections/Differentiators";
import Manifesto from "../sections/Manifesto";
import BlogPreview from "../sections/BlogPreview";
import Publico from "../sections/Publico";
import Sobre from "../sections/Sobre";
import Diagnostico from "../sections/Diagnostico";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <TrustBand />
        <Publico />
        <Positioning />
        <Numbers />
        <Services />
        <Differentiators />
        <Sobre />
        <Manifesto />
        <BlogPreview />
        <Diagnostico />
      </main>

      <Footer />
    </>
  );
}
