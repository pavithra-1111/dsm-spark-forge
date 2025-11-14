import { Button } from "@/components/ui/button";
import { Spark } from "@/components/Spark";

export const CTASection = () => {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Large decorative spark in background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <Spark size={400} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Spark className="mx-auto" size={48} />
          
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Start Your <span className="text-primary">Transformation</span> Today
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who have transformed their careers with DSM's practical, psychology-driven approach.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-gold text-lg px-12 py-7"
            >
              Join Accelerator
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-secondary text-secondary hover:bg-secondary/10 text-lg px-12 py-7"
            >
              Attend Masterclass
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
