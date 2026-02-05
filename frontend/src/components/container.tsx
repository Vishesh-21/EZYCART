import { cn } from "../lib/utils";

export const Container = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={cn("mx-auto max-w-7xl px-2 sm:px-2 lg:px-4", className)}>
      {children}
    </div>
  );
};
