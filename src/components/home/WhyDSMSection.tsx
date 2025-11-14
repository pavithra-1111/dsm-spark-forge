import { Spark } from "@/components/Spark";
import { User, Workflow, Zap, Users, Video, TrendingUp, Target } from "lucide-react";

const differentiators = [
  { icon: User, text: "Founder-led clarity" },
  { icon: Target, text: "Identity shift (not just skill learning)" },
  { icon: Zap, text: "Fast transformation using templates & workflows" },
  { icon: TrendingUp, text: "High-performance environment" },
  { icon: Video, text: "Live, action-based sessions" },
  { icon: Users, text: "Community-driven learning" },
  { icon: Workflow, text: "Real-world systems, not theory" },
];

export const WhyDSMSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative spark */}
      <div className="absolute top-10 right-10 opacity-10">
        <Spark size={200} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Spark className="mx-auto" size={32} />
          <h2 className="text-4xl md:text-5xl font-bold">
            Why DSM is <span className="text-primary">Different</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Psychology-driven transformation, not just content delivery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {differentiators.map((item, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-lg p-6 space-y-4 hover:border-secondary/50 transition-all duration-300 hover:shadow-glow-cyan animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <item.icon className="w-8 h-8 text-secondary" />
              <p className="text-foreground font-medium">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
