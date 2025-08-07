import { Logo } from "./Logo";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />
          
          <div className="flex items-center space-x-12">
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
          </div>
        </div>
      </div>
    </nav>
  );
};