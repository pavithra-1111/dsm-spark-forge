import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Data Analyst → Senior Data Scientist",
    image: "PS",
    content: "DSM transformed my career. I went from struggling with basics to building production-ready AI agents in 3 months. Salary increased by 80%!",
    impact: "₹8L → ₹14.4L"
  },
  {
    name: "Rahul Verma",
    role: "Software Engineer → AI Engineer",
    image: "RV",
    content: "The practical templates and workflows made all the difference. I'm now leading AI initiatives at my company.",
    impact: "₹12L → ₹22L"
  },
  {
    name: "Anjali Patel",
    role: "Business Analyst → ML Engineer",
    image: "AP",
    content: "Kunaal's teaching style is unique. He focuses on identity transformation, not just skills. I feel like a completely different professional now.",
    impact: "Career Switch Success"
  },
  {
    name: "Vikram Singh",
    role: "Graduate → AI Product Manager",
    image: "VS",
    content: "From zero to AI Product Manager in 6 months. The community support and practical focus helped me land my dream role.",
    impact: "₹0 → ₹18L"
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-blueprint">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-blueprint-foreground">
            Success <span className="text-primary">Stories</span>
          </h2>
          <p className="text-xl text-blueprint-foreground/80 max-w-2xl mx-auto">
            Real transformations from real professionals
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="bg-background/50 backdrop-blur-sm border-primary/20 p-8 space-y-6 hover:border-primary/50 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="w-10 h-10 text-primary/30" />
              
              <p className="text-foreground leading-relaxed">{testimonial.content}</p>

              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {testimonial.image}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
                <div className="text-sm font-bold text-primary">{testimonial.impact}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
