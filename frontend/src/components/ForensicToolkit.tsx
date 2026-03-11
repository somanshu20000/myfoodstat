import { FlaskConical, ShieldCheck, MapPin, Users } from "lucide-react";

const tools = [
  {
    icon: FlaskConical,
    title: "NUTRITION ANALYZER",
    description: "Calculate calories and nutrients from dishes and ingredients. Break down any street food into its macro and micronutrient profile.",
  },
  {
    icon: ShieldCheck,
    title: "FOOD AUTHENTICITY TESTS",
    description: "Community testing protocols — paneer iodine test, milk purity test, spice contamination detection, and more.",
  },
  {
    icon: MapPin,
    title: "STREET FOOD MAP",
    description: "Discover vendors and food near you. Browse community-verified locations with nutrition and safety data.",
  },
  {
    icon: Users,
    title: "CROWD INTELLIGENCE",
    description: "Every entry you contribute becomes part of India's largest open food dataset. Data belongs to the people.",
  },
];

const ForensicToolkit = () => {
  return (
    <section className="forensic-section bg-background">
      <div className="forensic-container">
        <h2 className="section-title">FOOD FORENSIC TOOLKIT</h2>
        <div className="section-rule" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="forensic-module p-6 hover:bg-accent transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="forensic-module p-3 bg-background group-hover:bg-card transition-colors">
                  <tool.icon size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold uppercase text-sm tracking-wider mb-2">
                    {tool.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForensicToolkit;
