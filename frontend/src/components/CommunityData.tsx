import { useEffect, useRef, useState } from "react";

const metrics = [
  { label: "FOODS LOGGED", target: 12847 },
  { label: "VENDORS MAPPED", target: 3241 },
  { label: "NUTRITION REPORTS", target: 8956 },
  { label: "FOOD TESTS", target: 1423 },
];

const AnimatedCounter = ({ target, started }: { target: number; started: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <span className="font-display font-bold text-4xl md:text-5xl text-foreground tabular-nums">
      {count.toLocaleString()}
    </span>
  );
};

const CommunityData = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="forensic-section bg-background" ref={ref}>
      <div className="forensic-container">
        <h2 className="section-title">COMMUNITY DATA</h2>
        <div className="section-rule" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="forensic-module p-6 text-center">
              <AnimatedCounter target={m.target} started={started} />
              <div className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground mt-2">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityData;
