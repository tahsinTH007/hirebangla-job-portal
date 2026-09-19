"use client";

import React, { useState } from "react";
import { Building2 } from "lucide-react";

interface CompanyLogoProps {
  src: string | null | undefined;
  alt: string;
  iconSize?: number;
}

// Company logo with a graceful fallback when the URL is missing or broken.
const CompanyLogo = ({ src, alt, iconSize = 28 }: CompanyLogoProps) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <Building2 size={iconSize} className="text-blue-600" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-contain"
      onError={() => setFailed(true)}
    />
  );
};

export default CompanyLogo;
