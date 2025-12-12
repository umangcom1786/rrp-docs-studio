import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesOverview from "@/components/ServicesOverview";
import DetailedServices from "@/components/DetailedServices";
import WhyChooseUs from "@/components/WhyChooseUs";
import ReviewsSection from "@/components/ReviewsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>RRP Enterprises – Government Documentation & Registration Services</title>
        <meta
          name="description"
          content="Fast and reliable services for Gumasta License, Udyam/MSME Registration, Rent Agreement, and Food License. Professional documentation support for businesses."
        />
        <meta
          name="keywords"
          content="Gumasta License, Shop Act Registration, Udyam Registration, MSME Registration, Rent Agreement Service, Food License Registration, Documentation Services, RRP Enterprises"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://rrpenterprises.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="RRP Enterprises – Government Documentation Services" />
        <meta
          property="og:description"
          content="Fast and reliable services for Gumasta License, Udyam/MSME Registration, Rent Agreement, and Food License."
        />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "RRP Enterprises",
            "description": "Government Documentation & Registration Services",
            "url": "https://rrpenterprises.com",
            "telephone": "+919999999999",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Mumbai",
              "addressRegion": "Maharashtra",
              "addressCountry": "IN"
            },
            "priceRange": "$$",
            "openingHours": ["Mo-Fr 09:00-19:00", "Sa 10:00-17:00"],
            "sameAs": [],
            "serviceArea": {
              "@type": "Country",
              "name": "India"
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ServicesOverview />
          <DetailedServices />
          <WhyChooseUs />
          <ReviewsSection />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
