import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface SparkProps {
  className?: string;
  size?: number;
  color?: "gold" | "cyan";
}

export const Spark = ({ className, size = 24, color = "gold" }: SparkProps) => {
  const colorClass = color === "gold" ? "text-primary" : "text-secondary";
  
  return (
    <div className={cn("inline-flex items-center justify-center", className)}>
      <Sparkles className={cn(colorClass, "animate-glow-pulse")} size={size} />
    </div>
  );
};
