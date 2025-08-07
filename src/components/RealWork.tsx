export const RealWork = () => {
  const caseStudies = [
    {
      title: "content automation platform",
      outcome: "40 hours/week saved",
      description: "built ai-powered content generation system that handles research, writing, and optimization automatically"
    },
    {
      title: "customer support intelligence",
      outcome: "85% faster response time", 
      description: "developed smart routing and auto-response system that resolves common issues instantly"
    },
    {
      title: "sales pipeline optimizer",
      outcome: "$2M+ additional revenue",
      description: "created predictive lead scoring and automated follow-up system that converts prospects efficiently"
    }
  ];

  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="regime-text-medium text-center text-primary mb-20">
          real work
        </h2>
        
        <div className="grid md:grid-cols-1 gap-12 max-w-4xl mx-auto">
          {caseStudies.map((study, index) => (
            <div key={index} className="regime-card border-l-4 border-l-primary">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <h3 className="text-2xl font-medium lowercase text-primary mb-2 md:mb-0">
                  {study.title}
                </h3>
                <span className="text-lg font-medium text-muted-foreground">
                  {study.outcome}
                </span>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                {study.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};