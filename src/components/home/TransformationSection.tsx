import { Lightbulb, Zap, Target } from "lucide-react";
import { Spark } from "@/components/Spark";
import { Card } from "@/components/ui/card";

const transformationSteps = [
  {
    icon: Lightbulb,
    title: "Clarity",
    description: "Know exactly what skills and direction you need",
    color: "primary"
  },
  {
    icon: Zap,
    title: "Capability",
    description: "Build AI + Data skills through templates & guided projects",
    color: "secondary"
  },
  {
    icon: Target,
    title: "Confidence",
    description: "Job-ready execution using psychology, positioning & mastery",
    color: "primary"
  },
];

export const TransformationSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <Spark className="mx-auto" size={32} />
          <h2 className="text-4xl md:text-5xl font-bold">
            The DSM <span className="text-primary">Transformation System</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A magician's arc from confusion to mastery
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {transformationSteps.map((step, index) => (
            <Card 
              key={index}
              className="bg-card border-border p-8 text-center space-y-6 hover:border-primary/50 transition-all duration-300 hover:shadow-glow-gold animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative inline-flex">
                <step.icon className={`w-16 h-16 ${step.color === 'primary' ? 'text-primary' : 'text-secondary'}`} />
                <Spark className="absolute -top-2 -right-2" size={16} />
              </div>
              
              <h3 className="text-2xl font-bold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
