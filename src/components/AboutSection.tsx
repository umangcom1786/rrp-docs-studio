import { Target, Eye, Heart, Award } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To simplify government documentation for every business in India.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To be the most trusted name in business registration services.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description: "Transparency, speed, accuracy, and customer satisfaction above all.",
  },
  {
    icon: Award,
    title: "Our Promise",
    description: "100% accurate documentation with complete support at every step.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Your Trusted Partner for{" "}
              <span className="text-royal">Business Documentation</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              RRP Enterprises is a trusted provider of government documentation and business 
              registration services. We help individuals and businesses complete paperwork 
              quickly and accurately.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our focus is transparency, speed, and a customer-first approach. With years of 
              experience and thousands of satisfied customers, we've built a reputation for 
              excellence in documentation services across India.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="text-4xl font-heading font-bold text-gold">5+</div>
                <div className="text-muted-foreground text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-heading font-bold text-gold">1000+</div>
                <div className="text-muted-foreground text-sm">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl font-heading font-bold text-gold">99%</div>
                <div className="text-muted-foreground text-sm">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-card rounded-2xl p-6 shadow-card border border-border hover:border-gold/30 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
