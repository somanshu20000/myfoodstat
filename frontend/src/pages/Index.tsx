import HeroSection from "@/components/HeroSection";
import ForensicToolkit from "@/components/ForensicToolkit";
import FoodMap from "@/components/FoodMap";
import CommunityData from "@/components/CommunityData";
import ContributeSection from "@/components/ContributeSection";
import DataVisualization from "@/components/DataVisualization";
import SocialProof from "@/components/SocialProof";
import MissionSection from "@/components/MissionSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header bar */}
      <header className="bg-card border-b-2 border-foreground">
        <div className="forensic-container flex items-center justify-between py-4">
          <div className="font-display font-bold text-xl tracking-tight">
            <span className="text-destructive">MY</span>
            <span className="text-primary">FOOD</span>
            <span className="text-foreground">STAT</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {["MAP", "DATA", "CONTRIBUTE", "ABOUT"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground hover:text-foreground hover:bg-accent px-2 py-1 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <HeroSection />
      <ForensicToolkit />
      <div id="map"><FoodMap /></div>
      <div id="data"><CommunityData /></div>
      <div id="contribute"><ContributeSection /></div>
      <DataVisualization />
      <SocialProof />
      <div id="about"><MissionSection /></div>

      {/* Footer */}
      <footer className="bg-foreground text-card py-8">
        <div className="forensic-container text-center">
          <div className="font-display font-bold text-sm tracking-widest mb-2">
            <span className="text-destructive">MY</span>
            <span className="text-primary">FOOD</span>
            <span>STAT</span>
          </div>
          <p className="font-body text-xs text-card/60">
            Open-source food intelligence for India. All data is community-contributed and publicly available.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
