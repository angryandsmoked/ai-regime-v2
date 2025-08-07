interface LogoProps {
  className?: string;
  variant?: "full" | "icon";
}

export const Logo = ({ className = "", variant = "full" }: LogoProps) => {
  return (
    <div className={`flex items-center ${variant === "full" ? "space-x-3" : ""} ${className}`}>
      {/* Enhanced AI Regime logo */}
      <div className="relative w-8 h-8 md:w-10 md:h-10">
        <svg
          viewBox="0 0 40 40"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer geometric frame */}
          <path
            d="M6 20C6 11.163 13.163 4 22 4C30.837 4 38 11.163 38 20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="text-regime-primary"
          />
          {/* Inner arc with gradient effect */}
          <path
            d="M10 20C10 13.373 15.373 8 22 8C28.627 8 34 13.373 34 20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="text-regime-secondary opacity-80"
          />
          {/* Center neural network node */}
          <circle
            cx="22"
            cy="20"
            r="2"
            fill="currentColor"
            className="text-regime-primary"
          />
          {/* Neural connections */}
          <line
            x1="22"
            y1="4"
            x2="22"
            y2="18"
            stroke="currentColor"
            strokeWidth="1"
            className="text-regime-secondary opacity-60"
          />
          <line
            x1="22"
            y1="22"
            x2="22"
            y2="36"
            stroke="currentColor"
            strokeWidth="1"
            className="text-regime-secondary opacity-60"
          />
          {/* Side nodes */}
          <circle cx="14" cy="12" r="1" fill="currentColor" className="text-regime-secondary opacity-40" />
          <circle cx="30" cy="12" r="1" fill="currentColor" className="text-regime-secondary opacity-40" />
          <line x1="22" y1="20" x2="14" y2="12" stroke="currentColor" strokeWidth="0.5" className="text-regime-secondary opacity-30" />
          <line x1="22" y1="20" x2="30" y2="12" stroke="currentColor" strokeWidth="0.5" className="text-regime-secondary opacity-30" />
        </svg>
      </div>
      {variant === "full" && (
        <span className="text-lg md:text-xl font-medium tracking-wider uppercase text-foreground">
          AI REGIME
        </span>
      )}
    </div>
  );
};