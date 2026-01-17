import { Search, MapPin, ArrowRight, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useState } from "react";

export function Hero() {
  const [, setLocation] = useLocation();
  const [city, setCity] = useState("amravati");
  const [procedure, setProcedure] = useState("");

  const handleCompare = () => {
    const selectedCity = city || "amravati";
    const selectedProcedure = procedure || "MRI Brain (Without Contrast)";
    setLocation(`/results?city=${encodeURIComponent(selectedCity)}&procedure=${encodeURIComponent(selectedProcedure)}`);
  };

  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 pb-32 medical-gradient">
      <div className="container max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-primary text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              Verified Medical Costs
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-slate-900 mb-6 text-balance"
            >
              Healthcare prices shouldn't be a <span className="text-primary relative inline-block">
                surprise
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-teal-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Compare verified medical costs across hospitals and diagnostic centers before you choose. The same medical test can cost up to <span className="font-semibold text-slate-900 bg-yellow-100 px-1 rounded">5× more</span> within the same city.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white p-2 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 max-w-2xl mx-auto lg:mx-0 flex flex-col sm:flex-row gap-2"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input 
                  className="pl-10 h-12 border-transparent bg-slate-50 focus-visible:ring-0 focus-visible:bg-white transition-colors text-base" 
                  placeholder="Search test (e.g. MRI Brain)" 
                  value={procedure}
                  onChange={(e) => setProcedure(e.target.value)}
                />
              </div>
              <div className="w-full sm:w-[180px]">
                <Select value={city} onValueChange={setCity}>
                  <SelectTrigger className="h-12 border-transparent bg-slate-50 focus:ring-0">
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="h-4 w-4 text-primary" />
                      <SelectValue placeholder="City" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="amravati">Amravati</SelectItem>
                    <SelectItem value="nagpur">Nagpur</SelectItem>
                    <SelectItem value="pune">Pune</SelectItem>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                    <SelectItem value="nashik">Nashik</SelectItem>
                    <SelectItem value="aurangabad">Aurangabad</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                size="lg" 
                className="h-12 w-full sm:w-auto px-8 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl"
                onClick={handleCompare}
              >
                Compare
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-4 flex items-center justify-center lg:justify-start gap-4 text-sm font-medium text-teal-700/80"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center">
                  <svg className="w-3 h-3 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Based on verified hospital bills
              </div>
              <span className="text-teal-200">•</span>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center">
                  <svg className="w-3 h-3 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                No hidden costs
              </div>
              <span className="text-teal-200">•</span>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center">
                  <svg className="w-3 h-3 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Free for patients
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-slate-500"
            >
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Verified Prices
              </span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                No Hidden Costs
              </span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                100% Free for Patients
              </span>
            </motion.div>
          </div>
          
          {/* Right Image/Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 relative w-full max-w-[500px] lg:max-w-none"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-100 to-blue-50 rounded-full blur-3xl opacity-60 -z-10 transform scale-110"></div>
            
            {/* Abstract Medical Graphic Representation */}
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                 {/* Card 1 */}
                <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex flex-col gap-3 animate-float-slow">
                  <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="h-2 w-20 bg-slate-100 rounded mb-2"></div>
                    <div className="h-2 w-12 bg-slate-100 rounded"></div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                    <span className="text-xs text-slate-400">Avg Cost</span>
                    <span className="text-sm font-bold text-slate-700">₹4,500</span>
                  </div>
                </div>
                 {/* Card 2 */}
                <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex flex-col gap-3 opacity-80">
                  <div className="h-10 w-10 rounded-full bg-teal-50 flex items-center justify-center text-primary">
                    <Search className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="h-2 w-16 bg-slate-100 rounded mb-2"></div>
                    <div className="h-2 w-24 bg-slate-100 rounded"></div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                 {/* Card 3 - Main Hero Card */}
                <div className="bg-white p-5 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-4 relative">
                  <div className="absolute -top-3 -right-3 bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full border border-red-200">
                    Save 45%
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-800">MRI Brain</h3>
                    <span className="text-xs text-slate-400">Bangalore</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-2xl font-bold text-primary">₹6,500</span>
                    <span className="text-sm text-slate-400 line-through mb-1">₹12,000</span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full text-xs h-8">View Details</Button>
                </div>

                {/* Card 4 */}
                <div className="bg-white/60 backdrop-blur p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-700">Verified Provider</div>
                    <div className="text-xs text-slate-500">Updated today</div>
                  </div>
                </div>
              </div>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
