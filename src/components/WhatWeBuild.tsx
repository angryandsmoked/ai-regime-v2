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
    <section id="what-we-build" className="py-16 sm:py-24 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-foreground mb-12 sm:mb-20 tracking-tight lowercase">
          what we build
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {offerings.map((offering, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-6 sm:p-8 hover:bg-card/80 transition-all duration-300 hover:scale-105 group">
              <div className="text-muted-foreground mb-4 sm:mb-6 group-hover:text-regime-primary transition-colors">
                {offering.icon}
              </div>
              
              <h3 className="text-lg sm:text-xl font-medium lowercase mb-3 sm:mb-4 text-foreground">
                {offering.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                {offering.description}
              </p>
              
              <Button 
                variant="outline" 
                size="sm"
                className="lowercase font-medium tracking-wide border-regime-secondary text-regime-secondary hover:bg-regime-secondary hover:text-regime-dark transition-colors duration-200"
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