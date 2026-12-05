import React from "react";

interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export function Logo({ className = "h-8 w-auto", inverted = false }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 144 36"
      role="img"
      aria-label="MFADX logo"
      className={className}
    >
      <text
        x="0"
        y="27"
        fontFamily="var(--font-poppins), Poppins, system-ui, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-0.8"
      >
        <tspan className={inverted ? "fill-white" : "fill-navy dark:fill-white"}>
          MF
        </tspan>
        <tspan className="fill-emerald">ADX</tspan>
      </text>
      <rect x="0" y="32" width="38" height="3" rx="1.5" className="fill-gold" />
    </svg>
  );
}
