import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bot, Code, Database, LineChart } from "lucide-react";

const programs = [
  {
    icon: Bot,
    title: "AI Agent Accelerator",
    description: "Practical workflows, automation, agent building, templates.",
    features: ["Agentic RAG", "Workflow Automation", "Template Library"]
  },
  {
    icon: Code,
    title: "Python Mastery Using AI",
    description: "Learn Python using AI-powered learning prompts.",
    features: ["AI-Powered Learning", "Real Projects", "Expert Guidance"]
  },
  {
    icon: Database,
    title: "SQL Mastery Using AI",
    description: "Industry-ready SQL skills simplified.",
    features: ["Database Design", "Query Optimization", "Real-World Cases"]
  },
  {
    icon: LineChart,
    title: "Data Science Mastery Track",
    description: "Roadmap-based, industry-focused.",
    features: ["Complete Roadmap", "Industry Projects", "Career Support"]
  },
];

export const ProgramsSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Transform Through Our <span className="text-primary">Programs</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Practical, outcome-driven learning paths designed for real-world success
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <Card 
              key={index}
              className="bg-card border-border p-8 space-y-6 hover:border-primary/50 transition-all duration-300 hover:shadow-glow-gold animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <program.icon className="w-12 h-12 text-primary" />
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold">{program.title}</h3>
                <p className="text-muted-foreground">{program.description}</p>
              </div>

              <ul className="space-y-2">
                {program.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                View Curriculum
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
