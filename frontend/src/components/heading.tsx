import React from "react";
import clsx from "clsx";

interface HeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeStyles = {
  sm: "text-xl md:text-2xl",
  md: "text-2xl md:text-3xl",
  lg: "text-3xl md:text-4xl",
  xl: "text-4xl md:text-5xl",
};

const alignStyles = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

export const Heading: React.FC<HeadingProps> = ({
  title,
  subtitle,
  align = "center",
  size = "lg",
  className,
}) => {
  return (
    <div className={clsx("mb-10 flex flex-col", alignStyles[align], className)}>
      {/* Title with lines */}
      <div className="flex items-center gap-4 w-full justify-center">
        <div className="flex-1 h-px bg-border hidden sm:block" />

        <h2
          className={clsx(
            "font-bold tracking-tight whitespace-nowrap",
            sizeStyles[size],
          )}
        >
          {title}
        </h2>

        <div className="flex-1 h-px bg-border hidden sm:block" />
      </div>

      {subtitle && (
        <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};
