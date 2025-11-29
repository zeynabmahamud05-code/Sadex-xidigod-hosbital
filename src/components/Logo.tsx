import { useState } from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const Logo = ({ size = "md", className = "" }: LogoProps) => {
  const [imageError, setImageError] = useState(false);
  
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  // Fallback if image doesn't load
  if (imageError) {
    return (
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center ${className}`}>
        <span className="text-white font-bold text-xl">⭐</span>
      </div>
    );
  }

  return (
    <img
      src="/hhhlog-removebg-preview.png"
      alt="Sadex Xidigod Hospital Logo"
      className={`${sizeClasses[size]} object-contain ${className}`}
      onError={() => setImageError(true)}
    />
  );
};

export default Logo;
