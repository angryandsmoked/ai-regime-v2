interface LogoProps {
  className?: string;
}

export const Logo = ({ className = "h-8 w-auto" }: LogoProps) => {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* AI Regime semi-circular logo */}
      <div className="relative w-8 h-8">
        <svg
          viewBox="0 0 32 32"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer arc */}
          <path
            d="M4 16C4 8.268 10.268 2 18 2C25.732 2 32 8.268 32 16"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="text-primary"
          />
          {/* Inner arc */}
          <path
            d="M8 16C8 10.477 12.477 6 18 6C23.523 6 28 10.477 28 16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-muted-foreground"
          />
          {/* Center divider */}
          <line
            x1="18"
            y1="2"
            x2="18"
            y2="16"
            stroke="currentColor"
            strokeWidth="1"
            className="text-muted-foreground"
          />
        </svg>
      </div>
      <span className="text-xl font-medium tracking-wider uppercase">
        AI REGIME
      </span>
    </div>
  );
};