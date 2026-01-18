import logoPngPath from "@assets/Care_Cost_1768721369444.png";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="container max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 text-white">
              <img src={logoPngPath} alt="CareCost Logo" className="h-8 w-auto object-contain brightness-0 invert" />
              <span className="font-display font-bold text-xl tracking-tight">CareCost</span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Bringing transparency to healthcare costs. We help patients make informed decisions by providing verified price comparisons across hospitals and diagnostic centers.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Search Prices</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">For Providers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div className="flex flex-col gap-2">
            <p>&copy; {new Date().getFullYear()} CareCost. All rights reserved.</p>
            <div className="flex flex-col gap-1">
              <p className="text-xs text-slate-600 italic">
                CareCost currently focuses on diagnostic tests and planned procedures in Maharashtra cities.
              </p>
              <p className="text-[10px] text-slate-700 font-medium">
                Prices verified within the last 30 days.
              </p>
            </div>
          </div>
          <p className="max-w-xl text-center md:text-right">
            Disclaimer: Prices are indicative, based on verified bills and provider listings. Final costs may vary based on medical condition and hospital policies.
          </p>
        </div>
      </div>
    </footer>
  );
}
