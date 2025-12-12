import { FileText, Building2, Home, Utensils, ArrowRight } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Gumasta License",
    description: "Quick Shop Act Registration with full documentation & verification.",
    features: ["Fast Processing", "Complete Support", "Error-Free"],
  },
  {
    icon: Building2,
    title: "Udyam/MSME Registration",
    description: "Fast registration for small businesses & startups with certificate support.",
    features: ["Official Certificate", "Online Process", "Quick Approval"],
  },
  {
    icon: Home,
    title: "Rent Agreement",
    description: "Digital + Offline Rent Agreement drafting, notarization & verification.",
    features: ["E-Stamping", "Notarization", "Home Delivery"],
  },
  {
    icon: Utensils,
    title: "Food License (FSSAI)",
    description: "Food business registration—FSSAI basic, state & central license.",
    features: ["All License Types", "Expert Guidance", "Compliance Support"],
  },
];

const ServicesOverview = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-background relative">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Our Core Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive documentation services to help your business stay compliant and grow.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-500 border border-border hover:border-gold/30 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={scrollToContact}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-navy flex items-center justify-center mb-5 group-hover:bg-gold transition-colors duration-300">
                <service.icon className="w-7 h-7 text-gold group-hover:text-navy transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-royal transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs bg-gold/10 text-gold px-2 py-1 rounded-full font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex items-center text-royal font-semibold text-sm group-hover:text-gold transition-colors">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>

              {/* Hover Accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
