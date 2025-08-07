export const OurEdge = () => {
  const advantages = [
    {
      title: "shipping speed",
      description: "we build and deploy in weeks, not months"
    },
    {
      title: "real-world focus",
      description: "practical solutions that solve actual business problems"
    },
    {
      title: "seamless integration", 
      description: "tools that work with your existing systems and workflows"
    },
    {
      title: "measured outcomes",
      description: "every project delivers trackable results and roi"
    },
    {
      title: "ongoing optimization",
      description: "continuous improvement based on performance data"
    },
    {
      title: "founder-led execution",
      description: "direct access to decision-makers who understand your vision"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="regime-text-medium text-center text-primary mb-20">
          our edge
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {advantages.map((advantage, index) => (
            <div key={index} className="border-b border-border pb-8">
              <h3 className="text-xl font-medium lowercase mb-3 text-primary">
                {advantage.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};