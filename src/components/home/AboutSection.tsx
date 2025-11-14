import { Card } from "@/components/ui/card";
import { Award, Building2, Users, Sparkles } from "lucide-react";
import kunaalPortrait from "@/assets/kunaal-portrait.jpg";

const highlights = [
  { icon: Sparkles, text: "AI, Data & Tech Strategist" },
  { icon: Award, text: "15 years experience" },
  { icon: Building2, text: "Corporate trainer for Dell, IIM, and global teams" },
  { icon: Users, text: "Built DSM to create high-income, future-proof professionals" },
];

export const AboutSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <Card className="bg-card border-primary/20 p-8 md:p-12 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Portrait */}
            <div className="order-2 md:order-1">
              <div className="relative">
                <div className="absolute inset-0 bg-secondary/20 rounded-full blur-3xl" />
                <img 
                  src={kunaalPortrait}
                  alt="Kunaal Naik"
                  className="relative rounded-full w-full max-w-sm mx-auto border-4 border-secondary/30"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 md:order-2 space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-primary font-semibold uppercase tracking-wider">Meet Your Strategist</p>
                <h2 className="text-4xl md:text-5xl font-bold">Kunaal Naik</h2>
              </div>

              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <highlight.icon className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <p className="text-muted-foreground">{highlight.text}</p>
                  </div>
                ))}
              </div>

              <p className="text-foreground leading-relaxed pt-4">
                With over 15 years of experience in AI, data science, and tech strategy, Kunaal has trained thousands of professionals and corporations worldwide. His mission is to transform professionals into high-income, AI-powered experts who are future-proof and industry-ready.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
