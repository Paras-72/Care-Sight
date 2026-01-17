import { Search, MapPin, Star, Info, ArrowLeft, Filter, SlidersHorizontal, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useSearch } from "wouter";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const sampleData: Record<string, Record<string, any[]>> = {
  "amravati": {
    "mri brain": [
      {
        id: 1,
        name: "Diagnostic Center A",
        location: "Camp Area, Amravati",
        rating: 4.4,
        reviews: 124,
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
        reviews: 89,
        priceRange: "₹8,000 – ₹12,000",
        includes: "Consultation required",
        machine: "3T",
        verified: true,
        updated: "within last 60 days",
        recommended: false,
      }
    ],
    "ct scan": [
      {
        id: 3,
        name: "Amravati Scans",
        location: "Rajapeth",
        rating: 4.3,
        reviews: 56,
        priceRange: "₹2,200 – ₹3,500",
        includes: "Report included",
        machine: "16 Slice",
        verified: true,
        updated: "within last 30 days",
        recommended: true,
      }
    ]
  },
  "nagpur": {
    "mri brain": [
      {
        id: 4,
        name: "Diagnostic Center X",
        location: "Dharampeth, Nagpur",
        rating: 4.5,
        reviews: 210,
        priceRange: "₹4,000 – ₹5,500",
        includes: "Report + CD",
        machine: "1.5T",
        verified: true,
        updated: "within last 30 days",
        recommended: true,
      }
    ]
  },
  "pune": {
    "ct scan": [
      {
        id: 5,
        name: "Diagnostic Center Y",
        location: "Kothrud, Pune",
        rating: 4.3,
        reviews: 180,
        priceRange: "₹2,500 – ₹3,800",
        includes: "Report included",
        machine: "32 Slice",
        verified: true,
        updated: "within last 30 days",
        recommended: true,
      }
    ]
  }
};

export default function Results() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  
  const rawCity = params.get("city") || "amravati";
  const rawProcedure = params.get("procedure") || "MRI Brain";
  
  const cityKey = rawCity.toLowerCase();
  const procedureKey = rawProcedure.toLowerCase().replace(/\s*\(.*\)\s*/, "").trim();

  let results = [];
  let isDefault = false;

  if (sampleData[cityKey]?.[procedureKey]) {
    results = sampleData[cityKey][procedureKey];
  } else if (sampleData[cityKey]?.["mri brain"]) {
    results = sampleData[cityKey]["mri brain"];
    isDefault = true;
  } else {
    results = sampleData["amravati"]["mri brain"];
    isDefault = true;
  }

  const displayCity = rawCity.charAt(0).toUpperCase() + rawCity.slice(1);
  const displayProcedure = results.length > 0 && !isDefault ? rawProcedure : "MRI Brain (Without Contrast)";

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
                {isDefault && (
                  <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                    Showing default results
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold text-slate-900">{displayProcedure}</h1>
              <div className="flex items-center gap-2 text-slate-600 font-medium">
                <MapPin className="w-4 h-4 text-primary" />
                📍 {displayCity}, Maharashtra
                <span className="w-1 h-1 bg-slate-300 rounded-full mx-1"></span>
                <span className="text-sm font-normal text-slate-500">Prices based on recent hospital bills</span>
              </div>
            </div>
          </div>

          {!sampleData[cityKey]?.[procedureKey] && !isDefault ? (
            <div className="py-20 text-center space-y-6 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <div className="max-w-md mx-auto space-y-4">
                <h3 className="text-xl font-bold text-slate-900">No data for this search yet</h3>
                <p className="text-slate-600">
                  We don’t have pricing data for <span className="font-semibold text-slate-900">"{rawProcedure}"</span> in <span className="font-semibold text-slate-900">{displayCity}</span> yet. We're constantly expanding our database.
                </p>
                <Link href="/">
                  <Button className="mt-4 bg-primary hover:bg-primary/90 text-white gap-2">
                    <Search className="w-4 h-4" />
                    Try another search
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Savings Highlight */}
              <div className="mb-10 p-5 rounded-2xl bg-teal-50 border border-teal-100 flex items-start gap-4">
                <div className="bg-white p-2.5 rounded-full shadow-sm text-primary">
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-teal-900 text-lg">💡 Potential Savings in {displayCity}</h4>
                  <p className="text-teal-800 leading-relaxed">
                    Patients in {displayCity} can save <span className="font-bold underline decoration-teal-300 underline-offset-2">₹4,000–₹7,000</span> by comparing prices across providers.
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
                            <span>₹2,000</span>
                            <span>₹15,000</span>
                          </div>
                        </div>
                      </div>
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
                                  <h3 className="text-xl font-bold text-slate-900">{provider.name}</h3>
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
                                  {provider.machine && (
                                    <Badge variant="outline" className="font-normal text-slate-500 border-slate-200">
                                      Machine: {provider.machine}
                                    </Badge>
                                  )}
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
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TooltipProvider>

                  {/* Bottom CTA */}
                  <div className="pt-12 pb-8 text-center space-y-6">
                    <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 inline-block w-full">
                      <h4 className="text-xl font-bold text-slate-900 mb-2">Search Again</h4>
                      <p className="text-slate-600 mb-6">Refine your criteria to see more specialized results.</p>
                      <Link href="/">
                        <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white gap-2 h-12 px-8">
                          <Search className="w-4 h-4" />
                          New Search
                        </Button>
                      </Link>
                    </div>

                    <p className="text-xs text-slate-400 px-8 leading-relaxed max-w-2xl mx-auto">
                      Disclaimer: Prices are indicative, based on verified bills and provider listings. Final costs may vary based on medical condition and hospital policies.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
