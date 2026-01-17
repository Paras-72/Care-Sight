import { ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function ComparisonDemo() {
  return (
    <section id="comparison" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              See how much you could save with transparency.
            </h2>
            <p className="text-lg text-slate-600">
              Healthcare costs vary significantly between providers for the exact same procedure. CareSight helps you identify these differences instantly.
            </p>
            
            <div className="flex items-start gap-4 p-4 rounded-xl bg-teal-50 border border-teal-100 text-teal-900 mt-4">
              <div className="bg-white p-2 rounded-full shadow-sm">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold mb-1">Potential Savings in Amravati</h4>
                <p className="text-sm text-teal-800/80">
                  Patients in Amravati can save up to <span className="font-bold">₹4,000–₹7,000</span> for MRI scans by comparing prices across providers.
                </p>
              </div>
            </div>
            
            <div className="pt-4">
              <Button variant="outline" className="gap-2 group">
                Try a search yourself <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-lg">
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
              <div className="bg-slate-900 text-white p-6 pb-8">
                <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">Procedure</div>
                <h3 className="text-2xl font-bold">MRI Brain (Without Contrast)</h3>
                <p className="text-slate-400 text-sm mt-1">📍 Amravati, Maharashtra • 1.5T Machine</p>
              </div>
              
              <div className="p-6 -mt-4 bg-white rounded-t-3xl space-y-4">
                {/* Provider 1 - Affordable */}
                <div className="relative group overflow-hidden rounded-xl border border-teal-200 bg-teal-50/50 p-5 hover:shadow-lg transition-all duration-300">
                  <div className="absolute top-0 right-0 bg-teal-100 text-teal-700 text-[10px] font-bold px-2 py-1 rounded-bl-lg uppercase tracking-wider">
                    Recommended Value
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-slate-900">Diagnostic Center A (Amravati)</h4>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        Camp Area • 4.4 <span className="text-yellow-400">★</span> (124 reviews)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end justify-between mt-4">
                    <div className="text-xs text-slate-500 bg-white px-2 py-1 rounded border border-slate-100">
                      Includes Report + CD
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">₹3,500 – ₹4,800</div>
                    </div>
                  </div>
                </div>
                
                {/* Provider 2 - Expensive */}
                <div className="rounded-xl border border-slate-100 bg-white p-5 hover:border-slate-200 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-slate-900">Hospital B (Amravati)</h4>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        Ravi Nagar • 4.2 <span className="text-yellow-400">★</span> (89 reviews)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end justify-between mt-4">
                    <div className="flex items-center gap-1 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                      Consultation Required <Tooltip>
                        <TooltipTrigger><Info className="h-3 w-3" /></TooltipTrigger>
                        <TooltipContent>Additional ₹800 consultation fee may apply</TooltipContent>
                      </Tooltip>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-slate-700">₹8,000 – ₹12,000</div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-2 text-center">
                  <p className="text-sm text-slate-400">
                    *Prices verified within the last 30 days
                  </p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
