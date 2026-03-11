import { Upload, MapPin, FlaskConical, Share2 } from "lucide-react";

const steps = [
  { num: "01", icon: Upload, title: "UPLOAD FOOD ITEM", desc: "Photograph and document the food you're eating. Add dish name and vendor." },
  { num: "02", icon: MapPin, title: "ADD VENDOR LOCATION", desc: "Pin the vendor on the map. Help others find verified food sources." },
  { num: "03", icon: FlaskConical, title: "RUN AUTHENTICITY TEST", desc: "Use simple home tests to check food purity. Follow our testing protocols." },
  { num: "04", icon: Share2, title: "SHARE DATA", desc: "Your entry becomes part of India's open food database. Data belongs to everyone." },
];

const ContributeSection = () => {
  return (
    <section className="forensic-section bg-card">
      <div className="forensic-container">
        <h2 className="section-title">CONTRIBUTE</h2>
        <div className="section-rule" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {steps.map((s) => (
            <div key={s.num} className="forensic-module p-5 hover:bg-accent transition-colors">
              <div className="font-display font-bold text-3xl text-muted-foreground/30 mb-3">{s.num}</div>
              <s.icon size={24} className="text-primary mb-3" />
              <h3 className="font-display font-bold uppercase text-xs tracking-wider mb-2">{s.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Upload mockup */}
        <div className="forensic-module p-6">
          <div className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground mb-4">
            UPLOAD FOOD EVIDENCE
          </div>
          <div className="border-2 border-dashed border-foreground/40 p-12 text-center hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
            <Upload size={32} className="mx-auto mb-3 text-muted-foreground" />
            <p className="font-display font-bold uppercase text-sm tracking-wider mb-1">
              DROP FILE HERE
            </p>
            <p className="font-body text-xs text-muted-foreground">
              JPG, PNG — Max 5MB
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContributeSection;
