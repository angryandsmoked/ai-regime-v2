export const WhoWeWorkWith = () => {
  const personas = [
    {
      label: "startup founders",
      description: "building fast, scaling smart, automation-first mindset"
    },
    {
      label: "digital agencies", 
      description: "delivering client value while protecting team bandwidth"
    },
    {
      label: "content creators",
      description: "growing audience and revenue with systematic processes"
    },
    {
      label: "ecommerce operators",
      description: "optimizing operations and customer experience at scale"
    },
    {
      label: "saas builders",
      description: "shipping features faster with intelligent automation"
    },
    {
      label: "service businesses",
      description: "streamlining workflows to focus on high-value work"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="regime-text-medium text-center text-primary mb-20">
          who we work with
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {personas.map((persona, index) => (
            <div key={index} className="regime-card group">
              <h3 className="text-xl font-medium lowercase mb-4 text-primary">
                {persona.label}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {persona.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};