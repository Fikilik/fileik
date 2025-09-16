import { Link } from "react-router-dom";
import React from "react";

interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link to="/" className={`inline-flex items-baseline leading-none ${className}`} aria-label="deliverby home">
      <span className="font-anton text-xl md:text-2xl tracking-tight select-none">
        <span className="text-black">Deliv</span>
        <span className="text-brand">e</span>
        <span className="text-black">r</span>
        <span className="text-green-600">by</span>
      </span>
    </Link>
  );
}
