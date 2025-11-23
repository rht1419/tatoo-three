import { Link } from "react-router-dom";
import { GradientBackground } from "@/components/ui/paper-design-shader-background";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <GradientBackground />
      
      {/* Studio Name in center top */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20">
        <h1 className="text-white font-light tracking-wider text-2xl">
          Studio Name
        </h1>
      </div>
      
      <main className="relative min-h-screen h-full w-full flex items-center justify-center overflow-hidden">
        <section className="text-center z-10 px-6 max-w-4xl mx-auto">
          <h1 className="font-cormorant text-white font-light tracking-tight text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-12 animate-fade-in">
            Where Art Meets Skin
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/portfolio">
              <Button
                variant="outline"
                size="lg"
                className="font-cormorant text-lg border-primary/40 text-white hover:bg-primary/10 hover:text-white px-8 py-6 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
              >
                View Portfolio
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                className="font-cormorant text-lg bg-primary/10 text-white hover:bg-primary/20 backdrop-blur-sm px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
