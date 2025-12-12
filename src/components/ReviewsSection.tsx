import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rajesh Kumar",
    business: "Kumar Traders",
    rating: 5,
    review: "Excellent service! Got my Gumasta License within 4 days. Very professional team and transparent process. Highly recommended for all shop owners.",
    service: "Gumasta License",
  },
  {
    name: "Priya Sharma",
    business: "Sharma Foods",
    rating: 5,
    review: "RRP Enterprises made FSSAI registration so simple. They handled everything from documentation to final delivery. Great support throughout!",
    service: "Food License",
  },
  {
    name: "Amit Patel",
    business: "Patel IT Solutions",
    rating: 5,
    review: "Got my Udyam Registration done in just one day! The team is very responsive and knowledgeable. Will definitely use their services again.",
    service: "MSME Registration",
  },
  {
    name: "Sunita Mehta",
    business: "Property Owner",
    rating: 5,
    review: "Needed urgent rent agreement for my tenant. RRP delivered it same day with proper e-stamping and notarization. Very impressed!",
    service: "Rent Agreement",
  },
];

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold text-sm tracking-wider uppercase mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Real feedback from real customers who trusted us with their documentation needs.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="relative bg-card rounded-2xl p-6 lg:p-8 shadow-card border border-border hover:border-gold/30 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                <Quote className="w-5 h-5 text-gold" />
              </div>

              {/* Rating Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating ? "text-gold fill-gold" : "text-silver"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{review.review}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <div className="font-heading font-semibold text-foreground">
                    {review.name}
                  </div>
                  <div className="text-sm text-muted-foreground">{review.business}</div>
                </div>
                <span className="text-xs bg-royal/10 text-royal px-3 py-1 rounded-full font-medium">
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-muted rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gold/80 border-2 border-background flex items-center justify-center text-navy text-xs font-bold"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div className="text-sm">
              <span className="font-semibold text-foreground">4.9/5</span>
              <span className="text-muted-foreground"> from 500+ reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
