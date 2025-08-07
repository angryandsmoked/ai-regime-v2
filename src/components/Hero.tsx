import { Button } from "./ui/button";

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Subtle abstract texture overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/3 rounded-full blur-2xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Main headline */}
          <h1 className="regime-text-large text-primary mb-8 leading-tight">
            built to deliver
          </h1>
          
          {/* Subheading */}
          <p className="regime-text-small text-muted-foreground mb-12 max-w-2xl leading-relaxed">
            building cutting-edge software products that automate operations and unlock new revenue streams through ai
          </p>
          
          {/* CTA Button */}
          <Button 
            size="lg" 
            className="regime-button text-base"
          >
            build with ai regime
          </Button>
        </div>
      </div>
    </section>
  );
};