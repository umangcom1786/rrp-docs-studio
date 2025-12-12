import { FileText, Building2, Home, Utensils, CheckCircle2, Clock, FileCheck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const detailedServices = [
  {
    id: "gumasta",
    icon: FileText,
    title: "Gumasta License (Shop Act Registration)",
    description: "Essential registration for shops and commercial establishments in India.",
    benefits: [
      "Legal authorization to operate your business",
      "Required for bank account opening",
      "Mandatory for employee hiring",
      "Valid proof of business establishment",
    ],
    documents: [
      "Aadhar Card & PAN Card",
      "Passport size photos",
      "Rent Agreement / NOC",
      "Business address proof",
    ],
    steps: [
      "Submit application with documents",
      "Document verification",
      "Payment of fees",
      "Certificate issuance",
    ],
    processingTime: "3-7 Working Days",
  },
  {
    id: "udyam",
    icon: Building2,
    title: "Udyam/MSME Registration",
    description: "Official registration for Micro, Small and Medium Enterprises with government benefits.",
    benefits: [
      "Access to government schemes & subsidies",
      "Priority sector lending from banks",
      "Lower interest rates on loans",
      "Protection against delayed payments",
    ],
    documents: [
      "Aadhar Card of proprietor",
      "PAN Card",
      "Business details",
      "Bank account details",
    ],
    steps: [
      "Online application submission",
      "OTP verification",
      "Details verification",
      "Instant certificate generation",
    ],
    processingTime: "Same Day",
  },
  {
    id: "rent",
    icon: Home,
    title: "Rent Agreement Services",
    description: "Complete rent agreement solutions including drafting, e-stamping, and notarization.",
    benefits: [
      "Legally valid documentation",
      "E-registration facility",
      "Protection for both parties",
      "Required for address proofs",
    ],
    documents: [
      "ID proofs of landlord & tenant",
      "Property documents",
      "Passport photos",
      "Previous agreement (if renewal)",
    ],
    steps: [
      "Agreement drafting",
      "E-stamp paper procurement",
      "Notarization/Registration",
      "Home delivery",
    ],
    processingTime: "1-3 Working Days",
  },
  {
    id: "fssai",
    icon: Utensils,
    title: "Food License (FSSAI Registration)",
    description: "Mandatory food safety license for all food business operators in India.",
    benefits: [
      "Legal permission to operate food business",
      "Consumer trust and credibility",
      "Avoid penalties up to ₹5 Lakhs",
      "Required for food advertising",
    ],
    documents: [
      "Identity & address proof",
      "Business registration documents",
      "Food safety management plan",
      "NOC from local authority",
    ],
    steps: [
      "Determine license type needed",
      "Document preparation",
      "Online application",
      "License issuance",
    ],
    processingTime: "7-15 Working Days",
    licenseTypes: ["Basic (Turnover < ₹12L)", "State (₹12L - ₹20Cr)", "Central (> ₹20Cr)"],
  },
];

const DetailedServices = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4">
            Service Details
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Everything You Need to Know
          </h2>
          <p className="text-muted-foreground text-lg">
            Detailed information about our services, requirements, and process.
          </p>
        </div>

        {/* Detailed Service Blocks */}
        <div className="space-y-8">
          {detailedServices.map((service, index) => (
            <div
              key={service.id}
              className={`bg-card rounded-3xl overflow-hidden shadow-card border border-border ${
                index % 2 === 0 ? "" : "lg:flex-row-reverse"
              }`}
            >
              <div className="p-8 lg:p-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-navy flex items-center justify-center shrink-0">
                    <service.icon className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mt-1">{service.description}</p>
                  </div>
                  <div className="md:ml-auto flex items-center gap-2 bg-gold/10 px-4 py-2 rounded-full shrink-0">
                    <Clock className="w-4 h-4 text-gold" />
                    <span className="text-gold font-semibold text-sm">{service.processingTime}</span>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {/* Benefits */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-royal font-semibold">
                      <Shield className="w-5 h-5" />
                      <span>Key Benefits</span>
                    </div>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                          <span className="text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Documents */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-royal font-semibold">
                      <FileCheck className="w-5 h-5" />
                      <span>Required Documents</span>
                    </div>
                    <ul className="space-y-3">
                      {service.documents.map((doc) => (
                        <li key={doc} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                          <span className="text-sm">{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Process Steps */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-royal font-semibold">
                      <FileText className="w-5 h-5" />
                      <span>Process Steps</span>
                    </div>
                    <ol className="space-y-3">
                      {service.steps.map((step, stepIndex) => (
                        <li key={step} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-5 h-5 rounded-full bg-gold text-navy text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {stepIndex + 1}
                          </span>
                          <span className="text-sm">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* License Types for FSSAI */}
                {service.licenseTypes && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <span className="text-sm text-muted-foreground font-medium">License Types: </span>
                    <div className="inline-flex flex-wrap gap-2 mt-2">
                      {service.licenseTypes.map((type) => (
                        <span
                          key={type}
                          className="text-xs bg-royal/10 text-royal px-3 py-1 rounded-full font-medium"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
                  <Button variant="gold" onClick={scrollToContact}>
                    Get Started Now
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                      Ask Questions on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailedServices;
