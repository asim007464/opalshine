import React from "react";

/**
 * Wordmark: "Opal" + accent "Shine". Use variant "light" on dark backgrounds.
 */
export function BrandLogo({ variant = "dark", className = "" }) {
  const opalClass =
    variant === "light" ? "text-white" : "text-[#1e293b]";
  return (
    <span className={`font-extrabold tracking-tight ${className}`}>
      <span className={opalClass}>Opal </span>
      <span className="text-[#448cff]">Shine</span>
    </span>
  );
}

export default BrandLogo;
