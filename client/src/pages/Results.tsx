import { Search, MapPin, Star, Info, ArrowLeft, Filter, SlidersHorizontal, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const results = [
  {
    id: 1,
    name: "Diagnostic Center A",
    location: "Camp Area, Amravati",
    rating: 4.4,
    reviews: 120,
    priceRange: "₹3,500 – ₹4,800",
    includes: "Report + CD",
    machine: "1.5T",
    verified: true,
    updated: "within last 30 days",
    recommended: true,
  },
  {
    id: 2,
    name: "Hospital B",
    location: "Ravi Nagar, Amravati",
    rating: 4.2,
    reviews: 85,
    priceRange: "₹8,000 – ₹12,000",
    includes: "Consultation required",
    machine: "3T",
    verified: true,
    updated: "within last 60 days",
    recommended: false,
  },
  {
    id: 3,
    name: "Hospital C",
    location: "Maltekdi, Amravati",
    rating: 4.0,
    reviews: 60,
    priceRange: "₹10,000 – ₹14,000",
    includes: "Consultation + Report",
    machine: "1.5T",
    verified: false,
    updated: "within last 30 days",
    recommended: false,
  }
];

export default function Results() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-8 pb-20">
        <div className="container max-w-5xl mx-auto px-4 md:px-8">
          
          {/* Results Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-primary transition-colors mb-2 group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                Back to price search
              </Link>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="bg-teal-50 text-teal-700 border-teal-100 font-medium">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Verified Medical Costs
                </Badge>
              </div>
              <h1 className="text-3xl font-bold text-slate-900">MRI Brain (Without Contrast)</h1>
              <div className="flex items-center gap-2 text-slate-600 font-medium">
                <MapPin className="w-4 h-4 text-primary" />
                📍 Amravati, Maharashtra
                <span className="w-1 h-1 bg-slate-300 rounded-full mx-1"></span>
                <span className="text-sm font-normal text-slate-500">Prices based on recent hospital bills</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <Button variant="outline" className="gap-2 border-slate-200">
                <Filter className="w-4 h-4" />
                Filters
              </Button>
              <Button variant="outline" className="gap-2 border-slate-200">
                <SlidersHorizontal className="w-4 h-4" />
                Sort
              </Button>
            </div>
          </div>

          {/* Savings Highlight */}
          <div className="mb-10 p-5 rounded-2xl bg-teal-50 border border-teal-100 flex items-start gap-4">
            <div className="bg-white p-2.5 rounded-full shadow-sm text-primary">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-teal-900 text-lg">💡 Potential Savings in Amravati</h4>
              <p className="text-teal-800 leading-relaxed">
                Patients in Amravati can save <span className="font-bold underline decoration-teal-300 underline-offset-2">₹4,000–₹7,000</span> by comparing MRI prices across providers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Filter Bar (Visual) */}
            <div className="lg:col-span-1 space-y-8 hidden lg:block">
              <div className="space-y-6 sticky top-24">
                <div>
                  <h5 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-primary" />
                    Filters
                  </h5>
                  <div className="space-y-5">
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-slate-700">Price Range</label>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full relative">
                        <div className="absolute left-[20%] right-[40%] top-0 bottom-0 bg-primary rounded-full"></div>
                        <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full shadow-sm"></div>
                        <div className="absolute right-[40%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full shadow-sm"></div>
                      </div>
                      <div className="flex justify-between text-xs text-slate-500 font-medium">
                        <span>₹3,000</span>
                        <span>₹15,000</span>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2">
                      <label className="text-sm font-semibold text-slate-700">Provider Type</label>
                      <div className="space-y-2">
                        {["Diagnostic Center", "Hospital", "Clinic"].map(type => (
                          <label key={type} className="flex items-center gap-3 cursor-pointer group">
                            <div className="w-5 h-5 border-2 border-slate-200 rounded group-hover:border-primary transition-colors"></div>
                            <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{type}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <label className="flex items-center justify-between cursor-pointer group">
                        <span className="text-sm font-semibold text-slate-700">Verified prices only</span>
                        <div className="w-10 h-6 bg-primary rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Education Box */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-4">
                  <h5 className="font-bold text-slate-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-primary" />
                    Why do prices vary?
                  </h5>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Machine quality (1.5T vs 3T)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Consultation included or not</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Infrastructure & brand overheads</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Results Cards */}
            <div className="lg:col-span-2 space-y-6">
              <TooltipProvider>
                {results.map((provider) => (
                  <Card key={provider.id} className={`overflow-hidden transition-all duration-300 border-slate-100 shadow-sm hover:shadow-md ${provider.recommended ? 'ring-2 ring-primary/20' : ''}`}>
                    <CardContent className="p-0">
                      {provider.recommended && (
                        <div className="bg-primary/5 text-primary text-[10px] font-bold px-4 py-1.5 uppercase tracking-widest border-b border-primary/10">
                          ⭐ Recommended Value
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex flex-col md:flex-row justify-between gap-4">
                          <div className="flex-grow space-y-3">
                            <div className="flex items-center gap-3">
                              <h3 className="text-xl font-bold text-slate-900">{provider.name} — Amravati</h3>
                              {provider.verified && (
                                <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-100 text-[10px] px-1.5 py-0 h-5">
                                  <CheckCircle2 className="w-3 h-3 mr-1" /> Verified
                                </Badge>
                              )}
                            </div>
                            
                            <div className="flex flex-wrap items-center gap-y-2 gap-x-4">
                              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <span className="font-bold text-slate-900">{provider.rating}</span>
                                <span className="text-slate-400">({provider.reviews} reviews)</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-sm text-slate-500">
                                <MapPin className="w-4 h-4" />
                                {provider.location}
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-2">
                              <Badge variant="outline" className="font-normal text-slate-500 border-slate-200">
                                Machine: {provider.machine}
                              </Badge>
                              <Badge variant="outline" className="font-normal text-slate-500 border-slate-200">
                                {provider.includes}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex flex-col items-start md:items-end justify-between min-w-[200px] gap-4">
                            <div className="text-left md:text-right">
                              <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Indicative Price</div>
                              <div className="text-2xl font-bold text-slate-900 tracking-tight">{provider.priceRange}</div>
                              <div className="text-[10px] text-slate-400 mt-0.5 italic">Indicative price</div>
                            </div>
                            <Button className="w-full md:w-auto bg-primary hover:bg-primary/90">View Details</Button>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                            <Clock className="w-3 h-3" />
                            Updated {provider.updated}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TooltipProvider>

              {/* Bottom CTA */}
              <div className="pt-12 pb-8 text-center space-y-6">
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 inline-block w-full">
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Not finding what you need?</h4>
                  <p className="text-slate-600 mb-6">You can refine your search or try another diagnostic test.</p>
                  <Link href="/">
                    <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white gap-2 h-12 px-8">
                      <Search className="w-4 h-4" />
                      Search Again
                    </Button>
                  </Link>
                </div>

                <p className="text-xs text-slate-400 px-8 leading-relaxed max-w-2xl mx-auto">
                  Disclaimer: Prices are indicative, based on verified bills and provider listings. Final costs may vary based on medical condition and hospital policies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
