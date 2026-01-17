import { CheckCircle2, ShieldCheck, UserCheck, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: CheckCircle2,
    title: "Verified Prices",
    description: "Based on real hospital bills and direct verification, ensuring what you see is what you pay."
  },
  {
    icon: Eye,
    title: "Transparent Ranges",
    description: "No misleading quotes. See the full price range including consultation and report fees."
  },
  {
    icon: ShieldCheck,
    title: "No Booking Bias",
    description: "We don't promote specific hospitals for commissions. Our listings are neutral and objective."
  },
  {
    icon: UserCheck,
    title: "Patient-First Design",
    description: "Built to reduce cost anxiety and help you plan your medical expenses confidently."
  }
];

export function TrustSection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why patients trust CareSight</h2>
          <p className="text-lg text-slate-600">We’re building India’s most transparent healthcare price database, designed to put patients back in control.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-none bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
              <CardContent className="pt-8 pb-8 px-6 text-center">
                <div className="mb-6 inline-flex p-4 rounded-2xl bg-white shadow-sm border border-slate-100 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
