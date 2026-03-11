import { Camera } from "lucide-react";

const posts = [
  { name: "Priya Sharma", location: "Delhi", text: "Tested paneer from local vendor using iodine solution — failed purity test. Synthetic starch detected. Reported on MyFoodStat.", time: "2 hours ago" },
  { name: "Arjun Patel", location: "Mumbai", text: "Found an amazing vada pav stall in Dadar. Clean prep area, fresh ingredients. Score: 4.5/5. Added to the map!", time: "5 hours ago" },
  { name: "Meera Krishnan", location: "Chennai", text: "Logged nutrition data for 12 different dosa varieties across 5 vendors. Calorie range: 180-420 kcal. Data uploaded.", time: "1 day ago" },
  { name: "Rahul Singh", location: "Lucknow", text: "Milk purity test on chai vendor sample — passed! Genuine full-fat milk confirmed. This vendor gets a blue badge.", time: "1 day ago" },
  { name: "Ananya Gupta", location: "Kolkata", text: "Mapped 8 new street food vendors near College Street. Kathi rolls, jhalmuri, and phuchka stalls now on the database.", time: "2 days ago" },
  { name: "Vikram Joshi", location: "Pune", text: "Spice contamination test on chaat masala — traces of artificial color found. Filed report with evidence photos.", time: "3 days ago" },
];

const SocialProof = () => {
  return (
    <section className="forensic-section bg-card">
      <div className="forensic-container">
        <h2 className="section-title">FIELD REPORTS</h2>
        <div className="section-rule" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((p, i) => (
            <div key={i} className="forensic-module p-5 hover:bg-accent transition-colors">
              {/* Photo placeholder */}
              <div className="w-full h-32 bg-background border-2 border-foreground/20 flex items-center justify-center mb-4">
                <Camera size={24} className="text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-foreground flex items-center justify-center">
                  <span className="text-card text-xs font-bold">{p.name[0]}</span>
                </div>
                <span className="font-display font-bold uppercase text-xs">{p.name}</span>
                <span className="font-body text-xs text-muted-foreground">· {p.location}</span>
              </div>
              <p className="font-body text-sm text-foreground leading-relaxed mb-3">{p.text}</p>
              <span className="font-body text-xs text-muted-foreground">{p.time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
