import { Button } from "./ui/button";

export const WhatWeBuild = () => {
  const offerings = [
    {
      title: "internal automation tools",
      description: "replace manual work with intelligent systems that handle repetitive tasks",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "ai-powered interfaces",
      description: "simplify complex business workflows with intuitive, intelligent user experiences",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "plug-and-play micro-products",
      description: "generate new revenue with standalone ai products that integrate seamlessly",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <section id="what-we-build" className="py-24 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="regime-text-medium text-center text-primary mb-20">
          what we build
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {offerings.map((offering, index) => (
            <div key={index} className="regime-card group">
              <div className="text-muted-foreground mb-6 group-hover:text-primary transition-colors">
                {offering.icon}
              </div>
              
              <h3 className="text-xl font-medium lowercase mb-4 text-primary">
                {offering.title}
              </h3>
              
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {offering.description}
              </p>
              
              <Button 
                variant="outline" 
                size="sm"
                className="lowercase font-medium tracking-wide"
              >
                explore
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};