import { Zap, ShieldCheck, IndianRupee, HeadphonesIcon, Users, Award } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Fast Processing",
    description: "Quick turnaround time with most services completed within 24-72 hours.",
  },
  {
    icon: ShieldCheck,
    title: "Verified & Error-Free",
    description: "100% accurate documentation with thorough verification at every step.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Charges",
    description: "Transparent pricing with no hidden fees. Best rates guaranteed.",
  },
  {
    icon: HeadphonesIcon,
    title: "Professional Support",
    description: "Dedicated support team available via call and WhatsApp.",
  },
  {
    icon: Users,
    title: "End-to-End Assistance",
    description: "Complete hand-holding from document collection to final delivery.",
  },
  {
    icon: Award,
    title: "Trusted by 1000+",
    description: "Proven track record with thousands of satisfied customers.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-royal rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4">
            Why Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Why Customers Trust{" "}
            <span className="text-gradient-gold">RRP Enterprises</span>
          </h2>
          <p className="text-silver text-lg">
            We're committed to making government documentation simple, fast, and hassle-free.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-gold/50 transition-all duration-300 hover:bg-white/10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mb-4 group-hover:bg-gold/30 transition-colors">
                <reason.icon className="w-6 h-6 text-gold" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-bold text-white mb-2">
                {reason.title}
              </h3>
              <p className="text-silver text-sm leading-relaxed">
                {reason.description}
              </p>

              {/* Decorative Checkmark */}
              <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                <span className="text-gold text-xs">✓</span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { value: "1000+", label: "Happy Customers" },
            { value: "5000+", label: "Documents Processed" },
            { value: "4.9★", label: "Customer Rating" },
            { value: "24hrs", label: "Average Processing" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-xl bg-white/5">
              <div className="text-3xl md:text-4xl font-heading font-bold text-gold mb-1">
                {stat.value}
              </div>
              <div className="text-silver text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
