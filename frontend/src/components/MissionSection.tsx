const MissionSection = () => {
  return (
    <section className="forensic-section bg-background">
      <div className="forensic-container">
        <div className="forensic-module p-8 md:p-12 text-center">
          <h2 className="font-display font-bold uppercase text-3xl md:text-4xl lg:text-5xl tracking-tight text-foreground leading-tight mb-6">
            BUILDING INDIA'S<br />OPEN FOOD DATABASE.
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            MyFoodStat is on a mission to improve food transparency and public health
            across India. Every data point you contribute helps build the world's largest
            open-source food intelligence platform — by the people, for the people.
          </p>
          <button className="forensic-module bg-primary text-primary-foreground px-8 py-4 font-display font-bold uppercase text-sm tracking-widest hover:bg-forensic-yellow hover:text-foreground transition-colors">
            JOIN THE INVESTIGATION
          </button>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
