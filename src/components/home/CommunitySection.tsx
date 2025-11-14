import { Card } from "@/components/ui/card";
import { Users, Trophy, Star, Video } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Visionaries Community",
    description: "Connect with like-minded professionals transforming their careers"
  },
  {
    icon: Trophy,
    title: "Flow Points & Badges",
    description: "Earn recognition: Rising Automator, Elite FlowSmith, Diamond Flowgrammer"
  },
  {
    icon: Video,
    title: "Weekly Flow Circle",
    description: "Live sessions with Kunaal and the community every week"
  },
  {
    icon: Star,
    title: "Project Showcase",
    description: "Share your work and get featured in the community wall"
  },
];

export const CommunitySection = () => {
  return (
    <section className="py-24 bg-blueprint">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-blueprint-foreground">
            Join the <span className="text-primary">Community</span>
          </h2>
          <p className="text-xl text-blueprint-foreground/80 max-w-2xl mx-auto">
            Gamified learning, recognition, and a tribe that pushes you forward
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="bg-background/50 backdrop-blur-sm border-primary/20 p-8 space-y-4 hover:border-primary/50 transition-all duration-300 hover:shadow-glow-gold animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
