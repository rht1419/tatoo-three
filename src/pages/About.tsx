import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Award, Users, Heart, Sparkles } from "lucide-react";
import SimpleSlideshow from "@/components/ui/SimpleSlideshow";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every piece of art we create, ensuring the highest quality standards.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building lasting relationships with our clients and contributing to the tattoo community.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our love for the art of tattooing drives us to push creative boundaries every day.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Continuously evolving our techniques while respecting traditional tattoo artistry.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-cormorant text-5xl md:text-6xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">About Our Studio</h1>
            <p className="text-orange-200 text-lg max-w-2xl mx-auto">
              A passion-driven collective of artists dedicated to creating meaningful body art
            </p>
          </div>

          {/* Story Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8 md:p-12">
                <h2 className="font-cormorant text-4xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Our Story</h2>
                <div className="space-y-4 text-orange-200 leading-relaxed">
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
                  <p>
                    We take pride in creating a welcoming, professional environment where clients feel comfortable
                    bringing their visions to life. From your first consultation to the final touch-up, we're with
                    you every step of the journey.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border-2 border-orange-500/30 shadow-2xl h-full">
                <img 
                  src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=800&auto=format&fit=crop" 
                  alt="Ink Canvas Studio" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="mb-20">
            <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-6 text-center hover:border-orange-500 transition-colors"
                >
                  <value.icon className="mx-auto mb-4 text-orange-500" size={48} />
                  <h3 className="font-cormorant text-2xl font-medium mb-3 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">{value.title}</h3>
                  <p className="text-orange-200">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="font-cormorant text-5xl font-semibold text-orange-500 mb-2">10+</div>
                <div className="text-orange-200">Years Experience</div>
              </div>
              <div>
                <div className="font-cormorant text-5xl font-semibold text-orange-500 mb-2">5K+</div>
                <div className="text-orange-200">Happy Clients</div>
              </div>
              <div>
                <div className="font-cormorant text-5xl font-semibold text-orange-500 mb-2">15+</div>
                <div className="text-orange-200">Award Winning</div>
              </div>
              <div>
                <div className="font-cormorant text-5xl font-semibold text-orange-500 mb-2">100%</div>
                <div className="text-orange-200">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Paragraph below statistics */}
          <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8 md:p-12">
            <p className="text-orange-200 leading-relaxed text-lg mb-4">
              Over the past decade, we've transformed from a small local studio into one of the most respected tattoo establishments in the region. 
              Our commitment to artistic excellence and client satisfaction has earned us numerous accolades and a loyal community of customers.
            </p>
            <p className="text-orange-200 leading-relaxed text-lg mb-4">
              Every tattoo we create is a testament to our dedication to craftsmanship, and every client interaction reinforces our belief that 
              body art is a deeply personal and meaningful form of self-expression.
            </p>
            <p className="text-orange-200 leading-relaxed text-lg">
              Our artists continue to push creative boundaries while maintaining the highest standards of safety and professionalism.
            </p>
          </div>
        </div>
      </main>

      {/* Full Width Slideshow Section */}
      <div className="w-full py-0">
        <div className="w-full">
          <SimpleSlideshow />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
