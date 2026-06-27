import Hero from "@/components/Hero";
import Audit from "@/components/Audit";
import Content from "@/components/Content";
import Community from "@/components/Community";
import AIStrategy from "@/components/AIStrategy";
import Vision from "@/components/Vision";
import BonusAndCTA from "@/components/BonusAndCTA";
import RouteProgress from "@/components/RouteProgress";

export default function Home() {
  return (
    <main className="relative">
      <RouteProgress />
      <Hero />
      <Audit />
      <Content />
      <Community />
      <AIStrategy />
      <Vision />
      <BonusAndCTA />
    </main>
  );
}
