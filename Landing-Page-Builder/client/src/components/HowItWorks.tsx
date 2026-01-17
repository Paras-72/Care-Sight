import { Search, Scale, Stethoscope } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Search a Procedure",
    description: "Enter the test or procedure you need (e.g., MRI, Blood Test, Angiography) and your city.",
    icon: Search
  },
  {
    id: "02",
    title: "Compare Verified Prices",
    description: "See a clear list of hospitals and diagnostic centers with their verified price ranges and inclusions.",
    icon: Scale
  },
  {
    id: "03",
    title: "Choose Confidently",
    description: "Select the provider that fits your budget and needs. No hidden costs, no surprises.",
    icon: Stethoscope
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-wide text-sm uppercase">Simple Process</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">How CareSight Works</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-100 -z-10"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-slate-50 shadow-xl shadow-slate-200/50 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
                <step.icon className="w-10 h-10 text-primary" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold border-4 border-white">
                  {step.id}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 max-w-xs leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
