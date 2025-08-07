import { Button } from "./ui/button";

export const BuildWithUs = () => {
  return (
    <section id="work-with-us" className="py-24 bg-gradient-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="regime-text-medium text-primary mb-8">
          build with us
        </h2>
        
        <p className="regime-text-small text-muted-foreground mb-12 max-w-2xl mx-auto">
          start a conversation about automating your operations and unlocking new revenue streams
        </p>
        
        <Button 
          size="lg" 
          className="regime-button text-base"
        >
          start your build
        </Button>
      </div>
    </section>
  );
};