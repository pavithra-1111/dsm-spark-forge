import { Users, Briefcase, TrendingUp, Youtube, Linkedin } from "lucide-react";

const stats = [
  { icon: TrendingUp, value: "15+", label: "Years Experience" },
  { icon: Users, value: "5000+", label: "Professionals Trained" },
  { icon: Briefcase, value: "100+", label: "Corporates Trained" },
  { icon: TrendingUp, value: "₹60M+", label: "Managed in Marketing" },
  { icon: Youtube, value: "11K+", label: "YouTube Subscribers" },
  { icon: Linkedin, value: "22K+", label: "LinkedIn Followers" },
];

export const TrustSection = () => {
  return (
    <section className="py-20 bg-blueprint">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center space-y-3 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <stat.icon className="w-8 h-8 mx-auto text-primary" />
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-blueprint-foreground/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
