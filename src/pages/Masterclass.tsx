import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const Masterclass = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
            Free <span className="text-primary">Masterclass</span>
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto">
            Masterclass registration coming soon.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Masterclass;
