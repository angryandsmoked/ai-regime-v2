import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <Logo />
          
          <nav className="flex items-center space-x-12">
            <a 
              href="#home" 
              className="text-sm font-medium tracking-wide lowercase hover:text-primary transition-colors"
            >
              home
            </a>
            <a 
              href="#what-we-build" 
              className="text-sm font-medium tracking-wide lowercase hover:text-primary transition-colors"
            >
              what we build
            </a>
            <a 
              href="#work-with-us" 
              className="text-sm font-medium tracking-wide lowercase hover:text-primary transition-colors"
            >
              work with us
            </a>
          </nav>
          
          <p className="text-sm text-muted-foreground">
            © 2024 AI Regime. Built to deliver.
          </p>
        </div>
      </div>
    </footer>
  );
};