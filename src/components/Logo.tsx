export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`group hover:scale-105 transition-transform overflow-hidden ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-full h-full bg-transparent"
        preserveAspectRatio="none"
      >
        <text 
          x="50" 
          y="46" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontWeight="900" 
          fontSize="54" 
          fill="#12953f" 
          textAnchor="middle" 
          textLength="94" 
          lengthAdjust="spacingAndGlyphs"
        >
          PZA
        </text>
        <text 
          x="50" 
          y="95" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontWeight="900" 
          fontSize="54" 
          fill="#e41a20" 
          textAnchor="middle" 
          textLength="94" 
          lengthAdjust="spacingAndGlyphs"
        >
          PIE
        </text>
      </svg>
    </div>
  );
}
