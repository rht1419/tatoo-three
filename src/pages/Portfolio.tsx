import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImageAutoSlider } from "@/components/ui/image-auto-slider";
import { Phone, MapPin, Mail, Clock, Award, Users, Heart } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/config";
import ThreeImageSlideshow from "@/components/ui/ThreeImageSlideshow";
import HeroSlideshow from "@/components/ui/HeroSlideshow";

const services = [
  {
    title: "Custom Designs",
    description: "Work one-on-one with our artists to create a unique tattoo that tells your story.",
  },
  {
    title: "Cover-ups",
    description: "Transform old or unwanted tattoos into stunning new pieces of art.",
  },
  {
    title: "Touch-ups & Restoration",
    description: "Refresh and restore your existing tattoos to their original glory.",
  },
  {
    title: "First-Timer Friendly",
    description: "Special care and guidance for those getting their first tattoo.",
  },
];

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every piece of art we create.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building lasting relationships with our clients and tattoo community.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our love for the art of tattooing drives us to push creative boundaries.",
  },
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <HeroSlideshow />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h1 className="font-cormorant text-5xl md:text-7xl font-bold mb-6 text-white">
                Ink Canvas Studio
              </h1>
              <p className="text-white text-2xl md:text-3xl max-w-3xl mx-auto leading-relaxed mb-10">
                Where Art Meets Skin - Crafting Masterpieces That Tell Your Story
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-black font-cormorant font-bold text-lg md:text-xl italic rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/30">
                  Book Consultation
                </button>
                <button className="px-8 py-4 border-2 border-white/50 text-white hover:bg-white/10 font-cormorant font-bold text-lg md:text-xl italic rounded-lg transition-all duration-300">
                  View Our Work
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Image Auto Slider Section */}
        <section className="py-16 bg-gradient-to-b from-black to-gray-900/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-cormorant text-4xl md:text-5xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
                Featured Masterpieces
              </h2>
              <p className="text-orange-200 text-lg max-w-2xl mx-auto">
                Explore our collection of custom tattoo designs and artwork
              </p>
            </div>
            
            {/* Statistics Section */}
            <div className="max-w-4xl mx-auto my-16">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-4">
                  <div className="font-cormorant text-3xl font-semibold text-orange-500 mb-1">10+</div>
                  <div className="text-orange-200 text-sm flex items-center justify-center gap-1">
                    <span>Years Experience</span>
                  </div>
                </div>
                <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-4">
                  <div className="font-cormorant text-3xl font-semibold text-orange-500 mb-1">5K+</div>
                  <div className="text-orange-200 text-sm flex items-center justify-center gap-1">
                    <span>Happy Clients</span>
                  </div>
                </div>
                <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-4">
                  <div className="font-cormorant text-3xl font-semibold text-orange-500 mb-1">15+</div>
                  <div className="text-orange-200 text-sm flex items-center justify-center gap-1">
                    <span>Award Winning</span>
                  </div>
                </div>
                <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-4">
                  <div className="font-cormorant text-3xl font-semibold text-orange-500 mb-1">100%</div>
                  <div className="text-orange-200 text-sm flex items-center justify-center gap-1">
                    <span>Satisfaction</span>
                    <Heart className="text-orange-500" size={16} />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Paragraphs Section */}
            <div className="max-w-3xl mx-auto my-12 text-center">
              <p className="text-orange-200 text-lg mb-6 leading-relaxed">
                For over a decade, we've been crafting exceptional body art that tells your unique story. Our award-winning artists combine traditional techniques with modern innovation to create tattoos that you'll treasure for a lifetime.
              </p>
              <p className="text-orange-200 text-lg mb-6 leading-relaxed">
                With thousands of satisfied clients and numerous industry accolades, we've established ourselves as one of the premier tattoo studios in the region. Every piece we create is a testament to our commitment to excellence and artistic integrity.
              </p>
              <p className="text-orange-200 text-lg leading-relaxed">
                Whether you're looking for your first tattoo or adding to an existing collection, our team will work closely with you to bring your vision to life. We believe that great tattoos are created through collaboration, skill, and passion.
              </p>
            </div>
            
            <div className="mb-20 rounded-2xl overflow-hidden shadow-2xl border border-orange-500/20">
              <ImageAutoSlider />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-gray-900/30" id="services">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="font-cormorant text-4xl md:text-5xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
                Our Premium Services
              </h2>
              <p className="text-orange-200 text-lg max-w-2xl mx-auto">
                Professional tattoo services tailored to bring your vision to life
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className="bg-gray-900/50 border border-orange-500/20 rounded-2xl p-8 hover:border-orange-500 transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center mb-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                      <span className="text-black font-cormorant font-bold text-xl">{index + 1}</span>
                    </div>
                  </div>
                  <h3 className="font-cormorant text-2xl font-semibold mb-4 text-orange-400">{service.title}</h3>
                  <p className="text-orange-200">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Three Image Slideshow */}
        <ThreeImageSlideshow />

        {/* About Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900/50 to-black" id="about">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-cormorant text-4xl md:text-5xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
                  Our Artistic Journey
                </h2>
                <div className="space-y-6 text-orange-200 text-lg leading-relaxed mb-8">
                  <p>
                    Founded with a vision to elevate tattoo artistry, our studio has become a sanctuary for those
                  seeking to express their stories through ink. We believe that every tattoo is more than just
                  art—it's a permanent piece of personal history.
                  </p>
                  <p>
                    Our team of award-winning artists brings together diverse styles and techniques, from traditional
                    American to Japanese irezumi, from photorealistic portraits to minimalist line work. Each artist
                    contributes their unique perspective while maintaining our commitment to excellence.
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-6 mb-10">
                  {values.map((value, index) => (
                    <div key={index} className="text-center">
                      <value.icon className="mx-auto mb-4 text-orange-500" size={40} />
                      <h3 className="font-cormorant text-xl font-medium text-orange-400 mb-2">{value.title}</h3>
                      <p className="text-orange-200 text-sm">{value.description}</p>
                    </div>
                  ))}
                </div>
                
                <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-black font-cormorant font-bold text-lg italic rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/30">
                  Learn More About Us
                </button>
              </div>
              
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden border-2 border-orange-500/30 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=800&auto=format&fit=crop" 
                    alt="Tattoo Studio" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl border-2 border-pink-500/50 bg-gradient-to-br from-pink-900/30 to-red-900/30 shadow-xl"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-2 border-orange-500/50 bg-gradient-to-br from-orange-900/30 to-yellow-900/30 shadow-xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-black" id="contact">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="font-cormorant text-4xl md:text-5xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
                Get In Touch
              </h2>
              <p className="text-orange-200 text-lg max-w-2xl mx-auto">
                Ready to bring your tattoo vision to life? Contact us today to schedule a consultation.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
              {/* Contact Info */}
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center">
                    <Phone className="text-orange-500" size={28} />
                  </div>
                  <div>
                    <h3 className="font-cormorant text-2xl font-semibold mb-2 text-orange-400">Phone</h3>
                    <a href={`tel:${STUDIO_CONFIG.phone}`} className="text-orange-200 text-lg hover:text-orange-300 transition-colors">
                      {STUDIO_CONFIG.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center">
                    <Mail className="text-orange-500" size={28} />
                  </div>
                  <div>
                    <h3 className="font-cormorant text-2xl font-semibold mb-2 text-orange-400">Email</h3>
                    <a href={`mailto:${STUDIO_CONFIG.email}`} className="text-orange-200 text-lg hover:text-orange-300 transition-colors">
                      {STUDIO_CONFIG.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center">
                    <Clock className="text-orange-500" size={28} />
                  </div>
                  <div>
                    <h3 className="font-cormorant text-2xl font-semibold mb-2 text-orange-400">Studio Hours</h3>
                    <p className="text-orange-200 text-lg">Tuesday - Saturday: 11am - 8pm</p>
                    <p className="text-orange-200 text-lg">Sunday - Monday: Closed</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center">
                    <MapPin className="text-orange-500" size={28} />
                  </div>
                  <div>
                    <h3 className="font-cormorant text-2xl font-semibold mb-2 text-orange-400">Studio Location</h3>
                    <p className="text-orange-200 text-lg">{STUDIO_CONFIG.address}</p>
                  </div>
                </div>
              </div>
              
              {/* Map Section */}
              <div className="rounded-3xl overflow-hidden border-2 border-orange-500/30 shadow-2xl h-full">
                <iframe
                  src={STUDIO_CONFIG.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '500px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Studio Location"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-orange-900/30 via-red-900/30 to-pink-900/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-cormorant text-4xl md:text-5xl font-semibold mb-6 text-white">
                Ready to Start Your Journey?
              </h2>
              <p className="text-orange-100 text-xl mb-10 max-w-2xl mx-auto">
                Book a consultation with our artists to discuss your tattoo ideas
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="px-10 py-5 bg-gradient-to-r from-orange-500 to-red-500 text-black font-cormorant font-bold text-xl italic rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/50">
                  Book Your Session
                </button>
                <button className="px-10 py-5 border-2 border-white/30 text-white hover:bg-white/10 font-cormorant font-bold text-xl italic rounded-xl transition-all duration-300">
                  View Portfolio
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
