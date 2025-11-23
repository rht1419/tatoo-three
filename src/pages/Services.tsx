import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Palette, Image, RefreshCw, Smile, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Palette,
    title: "Custom Designs",
    description: "Work one-on-one with our artists to create a unique tattoo that tells your story.",
    features: ["Initial consultation", "Multiple design revisions", "Personalized artwork"],
  },
  {
    icon: Image,
    title: "Cover-ups",
    description: "Transform old or unwanted tattoos into stunning new pieces of art.",
    features: ["Expert color matching", "Creative redesigns", "Professional execution"],
  },
  {
    icon: RefreshCw,
    title: "Touch-ups & Restoration",
    description: "Refresh and restore your existing tattoos to their original glory.",
    features: ["Color enhancement", "Line refinement", "Free touch-ups within 1 year"],
  },
  {
    icon: Smile,
    title: "First-Timer Friendly",
    description: "Special care and guidance for those getting their first tattoo.",
    features: ["Detailed process explanation", "Comfort-focused approach", "Aftercare guidance"],
  },
];

const styles = [
  "Traditional American",
  "Japanese",
  "Black & Grey",
  "Color Realism",
  "Portraits",
  "Geometric",
  "Watercolor",
  "Neo-Traditional",
  "Minimalist",
  "Tribal",
  "Script & Lettering",
  "Dotwork",
];

const Services = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-cormorant text-5xl md:text-6xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Our Services</h1>
            <p className="text-orange-200 text-lg max-w-2xl mx-auto">
              Professional tattoo services tailored to bring your vision to life
            </p>
          </div>

          {/* Hero Section with Tattoo Styles */}
          <div className="mb-20 bg-gray-900/50 border border-orange-500/20 rounded-lg p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { 
                  name: "Traditional American", 
                  id: "traditional-american",
                  image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=400&auto=format&fit=crop"
                },
                { 
                  name: "Japanese", 
                  id: "japanese",
                  image: "https://images.unsplash.com/photo-1524799526615-766a9833dec0?q=80&w=400&auto=format&fit=crop"
                },
                { 
                  name: "Black & Grey", 
                  id: "black-grey",
                  image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=400&auto=format&fit=crop"
                },
                { 
                  name: "Color Realism", 
                  id: "color-realism",
                  image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
                },
                { 
                  name: "Portraits", 
                  id: "portraits",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
                },
                { 
                  name: "Geometric", 
                  id: "geometric",
                  image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=400&auto=format&fit=crop"
                },
                { 
                  name: "Watercolor", 
                  id: "watercolor",
                  image: "https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?q=80&w=400&auto=format&fit=crop"
                },
                { 
                  name: "Neo-Traditional", 
                  id: "neo-traditional",
                  image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=400&auto=format&fit=crop"
                }
              ].map((style, index) => (
                <Link 
                  key={index}
                  to={`/tattoo-styles/${style.id}`}
                  className="block overflow-hidden rounded-lg border-2 border-orange-500/30 hover:border-orange-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/20"
                >
                  <div className="aspect-square w-full overflow-hidden">
                    <img 
                      src={style.image} 
                      alt={style.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="bg-gray-900/80 p-2 text-center">
                    <span className="font-cormorant text-orange-300 text-base font-medium">{style.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Main Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8 hover:border-orange-500 transition-colors"
              >
                <service.icon className="text-orange-500 mb-4" size={48} />
                <h3 className="font-cormorant text-3xl font-medium mb-3 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">{service.title}</h3>
                <p className="text-orange-200 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-orange-200">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Process & Safety */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8">
              <Clock className="text-orange-500 mb-4" size={48} />
              <h3 className="font-cormorant text-3xl font-medium mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Our Process</h3>
              <ol className="space-y-3 text-orange-200">
                <li className="flex gap-3">
                  <span className="font-semibold text-orange-500">1.</span>
                  <span>Initial consultation to discuss your ideas and vision</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-orange-500">2.</span>
                  <span>Custom design creation and approval</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-orange-500">3.</span>
                  <span>Professional tattooing session in a sterile environment</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-orange-500">4.</span>
                  <span>Comprehensive aftercare instructions and support</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-orange-500">5.</span>
                  <span>Free touch-up session within the first year</span>
                </li>
              </ol>
            </div>

            <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8">
              <Shield className="text-orange-500 mb-4" size={48} />
              <h3 className="font-cormorant text-3xl font-medium mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Health & Safety</h3>
              <ul className="space-y-3 text-orange-200">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0 mt-2" />
                  <span>All equipment is sterilized and single-use needles are used</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0 mt-2" />
                  <span>Studio follows strict health department regulations</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0 mt-2" />
                  <span>Premium, vegan-friendly ink options available</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0 mt-2" />
                  <span>Artists are bloodborne pathogen certified</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0 mt-2" />
                  <span>Clean, comfortable, and private tattooing spaces</span>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-8 md:p-12 text-center">
            <h2 className="font-cormorant text-4xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Ready to Get Started?</h2>
            <p className="text-orange-200 text-lg mb-8 max-w-2xl mx-auto">
              Book a consultation with our artists to discuss your tattoo ideas and get a custom quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="font-cormorant text-lg bg-orange-500 hover:bg-orange-600">
                <Link to="/contact">Book Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-cormorant text-lg border-orange-500/40 text-orange-300 hover:bg-orange-500/20">
                <Link to="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
