import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import MarqueeText from "@/components/MarqueeText";
import AboutSection from "@/components/AboutSection";
import CinematicQuote from "@/components/CinematicQuote";
import StatsSection from "@/components/StatsSection";
import MessagesSection from "@/components/MessagesSection";
import LetterSection from "@/components/LetterSection";
import StoriesSection from "@/components/StoriesSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <main className="min-h-screen">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <MarqueeText text="Amor · Gratidão · Admiração · Família" />
      <AboutSection />
      <CinematicQuote
        quote="Não precisa de título para ser pai — basta ter o coração de um."
        author="Com amor eterno"
      />
      <StatsSection />
      <MessagesSection />
      <LetterSection />
      <StoriesSection />
      <CinematicQuote
        quote="O maior presente que a vida me deu foi ter você como tio."
      />
      <Footer />
    </main>
  );
};

export default Index;
