export default function Logo({ size = "h-12", color = "currentColor", layout = "vertical" }: { size?: string, color?: string, layout?: "horizontal" | "vertical" }) {
  const icon = (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Square Border */}
      <rect
        x="10"
        y="10"
        width="80"
        height="80"
        stroke={color}
        strokeWidth="6"
        rx="2"
      />
      
      {/* Vertical Bars representing a sectional door/shutter pattern */}
      <rect x="28" y="25" width="6" height="50" fill={color} />
      <rect x="42" y="25" width="6" height="50" fill="#3b82f6" />
      <rect x="56" y="25" width="6" height="50" fill={color} />
      <rect x="70" y="25" width="6" height="50" fill="#3b82f6" />
    </svg>
  );

  if (layout === "horizontal") {
    return (
      <div className={`flex items-center gap-3 ${size}`}>
        <div className="h-full">{icon}</div>
        <span 
          className="font-bold tracking-tight text-primary leading-none whitespace-nowrap"
          style={{ fontSize: '1.25rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}
        >
          Enna Chiusure
        </span>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center gap-2 ${size}`}>
      <div className="h-2/3">{icon}</div>
      <span 
        className="font-bold tracking-tight text-primary leading-none whitespace-nowrap"
        style={{ fontSize: '1.1rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}
      >
        Enna Chiusure
      </span>
    </div>
  );
}

