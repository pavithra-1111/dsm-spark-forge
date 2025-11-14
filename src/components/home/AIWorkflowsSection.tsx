import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Database, MessageSquare, Users, FileText, GitBranch } from "lucide-react";

const workflows = [
  {
    icon: GitBranch,
    title: "Agentic RAG",
    description: "Build intelligent document retrieval systems"
  },
  {
    icon: MessageSquare,
    title: "LinkedIn Content Agent",
    description: "Automate professional content creation"
  },
  {
    icon: Database,
    title: "Talk-to-SQL",
    description: "Natural language database queries"
  },
  {
    icon: Users,
    title: "Lead Qualification Agent",
    description: "Automate sales pipeline management"
  },
  {
    icon: FileText,
    title: "Proposal Generator",
    description: "AI-powered business proposals"
  },
];

export const AIWorkflowsSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            AI Agent <span className="text-secondary">Workflows</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Master practical AI workflows that companies are looking for
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {workflows.map((workflow, index) => (
            <Card 
              key={index}
              className="bg-card border-border p-6 space-y-4 text-center hover:border-secondary/50 transition-all duration-300 hover:shadow-glow-cyan animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <workflow.icon className="w-12 h-12 mx-auto text-secondary" />
              <h3 className="font-bold text-foreground">{workflow.title}</h3>
              <p className="text-sm text-muted-foreground">{workflow.description}</p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="border-secondary text-secondary hover:bg-secondary/10"
          >
            See All Demos
          </Button>
        </div>
      </div>
    </section>
  );
};
