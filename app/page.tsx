import Hero from "@/components/Hero";
import StatsCounter from "@/components/StatsCounter";
import HostCities from "@/components/HostCities";
import Mascots from "@/components/Mascots";
import Bracket from "@/components/Bracket";
import GoalCelebration from "@/components/GoalCelebration";
import Footer from "@/components/Footer";
import FloatingChat from "@/components/FloatingChat";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsCounter />
      <HostCities />
      <Mascots />
      <Bracket />
      <GoalCelebration />
      <Footer />
      <FloatingChat />
    </main>
  );
}
