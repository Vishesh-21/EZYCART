import { cn } from "../lib/utils";

export const Container = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={cn("mx-auto max-w-7xl px-2 lg:px-6", className)}>
      {children}
    </div>
  );
};
