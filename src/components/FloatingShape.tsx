interface FloatingShapeProps {
  className?: string;
  shape: "circle" | "star" | "heart" | "cloud";
  size?: "sm" | "md" | "lg";
  color?: "coral" | "sky" | "sunshine" | "mint" | "lavender";
  delay?: string;
}

const FloatingShape = ({
  className = "",
  shape,
  size = "md",
  color = "coral",
  delay = "0s",
}: FloatingShapeProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-20 h-20",
  };

  const colorClasses = {
    coral: "fill-coral/30",
    sky: "fill-sky/30",
    sunshine: "fill-sunshine/30",
    mint: "fill-mint/30",
    lavender: "fill-lavender/30",
  };

  const shapes = {
    circle: (
      <svg viewBox="0 0 100 100" className={`${sizeClasses[size]} ${colorClasses[color]}`}>
        <circle cx="50" cy="50" r="45" />
      </svg>
    ),
    star: (
      <svg viewBox="0 0 100 100" className={`${sizeClasses[size]} ${colorClasses[color]}`}>
        <polygon points="50,5 61,40 98,40 68,62 79,97 50,75 21,97 32,62 2,40 39,40" />
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 100 100" className={`${sizeClasses[size]} ${colorClasses[color]}`}>
        <path d="M50,88 C20,60 5,40 5,25 C5,10 20,5 35,15 C45,22 50,30 50,30 C50,30 55,22 65,15 C80,5 95,10 95,25 C95,40 80,60 50,88 Z" />
      </svg>
    ),
    cloud: (
      <svg viewBox="0 0 100 60" className={`${sizeClasses[size]} ${colorClasses[color]}`}>
        <ellipse cx="30" cy="40" rx="25" ry="18" />
        <ellipse cx="55" cy="35" rx="30" ry="22" />
        <ellipse cx="75" cy="42" rx="20" ry="15" />
      </svg>
    ),
  };

  return (
    <div
      className={`absolute animate-float opacity-60 ${className}`}
      style={{ animationDelay: delay }}
    >
      {shapes[shape]}
    </div>
  );
};

export default FloatingShape;
