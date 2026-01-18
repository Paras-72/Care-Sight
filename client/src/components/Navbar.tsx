import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import logoPngPath from "@assets/Care_Cost_1768721369444.png";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between mx-auto px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
          <div className="p-1 rounded-lg relative overflow-hidden">
            <img src={logoPngPath} alt="CareCost Logo" className="h-10 w-auto object-contain" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                CareCost
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 tracking-wider">BETA</span>
            </div>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            How It Works
          </a>
          <a href="#comparison" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Price Comparison
          </a>
          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            About Us
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:shadow-primary/30 hover:-translate-y-0.5">
            Compare Prices
          </Button>
        </div>
      </div>
    </nav>
  );
}
