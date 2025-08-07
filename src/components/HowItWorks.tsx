export const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "we understand your workflow",
      description: "deep dive into your current processes to identify automation opportunities"
    },
    {
      number: "02", 
      title: "we build tools that do the work",
      description: "develop custom ai solutions that integrate seamlessly with your operations"
    },
    {
      number: "03",
      title: "you launch and grow without friction",
      description: "deploy intelligent systems that scale with your business needs"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="regime-text-medium text-center text-primary mb-20">
          how it works
        </h2>
        
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="text-6xl font-light text-muted-foreground mb-8 group-hover:text-primary transition-colors">
                {step.number}
              </div>
              
              <h3 className="text-xl font-medium lowercase mb-4 text-primary">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};