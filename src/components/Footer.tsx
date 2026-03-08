import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="glass-strong mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold text-foreground">
                Climate<span className="text-primary">Scope</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              AI-powered climate news curation across energy, mobility, food, industry, technology, policy, and nature sectors.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Sectors</h4>
            <div className="grid grid-cols-2 gap-1">
              {["energy", "mobility", "food", "industry", "technology", "policy", "nature"].map((s) => (
                <Link
                  key={s}
                  to={`/sector/${s}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors capitalize"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">About</h4>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors block mb-1">
              Our Mission
            </Link>
            <p className="text-xs text-muted-foreground mt-4">
              © {new Date().getFullYear()} ClimateScope. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
