import { NavLink } from "@/components/NavLink";
import { Sparkles, Youtube, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="w-6 h-6" />
              <span className="font-bold text-xl">DSM</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Data Science Masterminds - Transform your career with AI, Data & Automation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <NavLink to="/programs" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Programs
              </NavLink>
              <NavLink to="/masterclass" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Masterclass
              </NavLink>
              <NavLink to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </NavLink>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold mb-4">Resources</h3>
            <div className="space-y-2">
              <NavLink to="/testimonials" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Testimonials
              </NavLink>
              <NavLink to="/ai-demos" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                AI Demos
              </NavLink>
              <NavLink to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </NavLink>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:contact@dsm.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Data Science Masterminds. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
