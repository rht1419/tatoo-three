import { useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImageAutoSlider } from "@/components/ui/image-auto-slider";

// Mock data for different tattoo styles
const styleImages: Record<string, string[]> = {
  "traditional-american": [
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2152&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2126&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151?q=80&w=1965&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1673264933212-d78737f38e48?q=80&w=1974&auto=format&fit=crop"
  ],
  "japanese": [
    "https://images.unsplash.com/photo-1524799526615-766a9833dec0?q=80&w=1935&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2030&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2030&auto=format&fit=crop"
  ],
  "black-grey": [
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505691723518-36a6f1b4a6d2?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1974&auto=format&fit=crop"
  ],
  "color-realism": [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1974&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1675705721263-0bbeec261c49?q=80&w=1974&auto=format&fit=crop"
  ],
  "portraits": [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1974&auto=format&fit=crop"
  ],
  "geometric": [
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1673264933212-d78737f38e48?q=80&w=1974&auto=format&fit=crop"
  ],
  "watercolor": [
    "https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?q=80&w=2030&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1675705721263-0bbeec261c49?q=80&w=1940&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524799526615-766a9833dec0?q=80&w=1935&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2152&auto=format&fit=crop"
  ],
  "neo-traditional": [
    "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2126&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151?q=80&w=1965&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1673264933212-d78737f38e48?q=80&w=1974&auto=format&fit=crop"
  ],
  "minimalist": [
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505691723518-36a6f1b4a6d2?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1974&auto=format&fit=crop"
  ],
  "tribal": [
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2030&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2030&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1675705721263-0bbeec261c49?q=80&w=1940&auto=format&fit=crop"
  ],
  "script-lettering": [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1974&auto=format&fit=crop"
  ],
  "dotwork": [
    "https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?q=80&w=2030&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1675705721263-0bbeec261c49?q=80&w=1940&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524799526615-766a9833dec0?q=80&w=1935&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2152&auto=format&fit=crop"
  ]
};

const styleDescriptions: Record<string, string> = {
  "traditional-american": "Traditional American tattoos are bold, iconic designs with thick outlines and a limited color palette. These timeless pieces often feature classic imagery like eagles, roses, skulls, and pin-up girls.",
  "japanese": "Japanese tattoo art, or Irezumi, is characterized by elaborate, full-body compositions with mythological creatures, koi fish, dragons, and samurai. These designs often tell a story and require years to complete.",
  "black-grey": "Black and grey tattoos use varying shades of black ink to create depth and dimension. This style is perfect for portraits, realistic imagery, and detailed artwork that requires subtle tonal variations.",
  "color-realism": "Color realism tattoos aim to replicate photographs with stunning accuracy. These pieces showcase incredible detail, vibrant colors, and lifelike textures that make the artwork appear three-dimensional.",
  "portraits": "Portrait tattoos capture the likeness of people, pets, or celebrities with remarkable precision. These designs require exceptional skill to translate photographic detail into skin art.",
  "geometric": "Geometric tattoos use mathematical shapes, patterns, and symmetry to create visually striking designs. These can range from simple mandalas to complex sacred geometry compositions.",
  "watercolor": "Watercolor tattoos mimic the flowing, blended appearance of watercolor paintings. These designs feature vibrant color blends without traditional outlines, creating an artistic, painterly effect.",
  "neo-traditional": "Neo-traditional tattoos blend classic American traditional elements with modern techniques. These designs feature more detail, varied color palettes, and refined linework while maintaining bold, iconic imagery.",
  "minimalist": "Minimalist tattoos focus on simplicity and clean lines. These small, understated designs often carry deep personal meaning and make a statement through their restraint rather than complexity.",
  "tribal": "Tribal tattoos are bold, black designs inspired by indigenous cultures worldwide. These patterns often feature interconnected lines and shapes that flow with the body's natural contours.",
  "script-lettering": "Script and lettering tattoos transform words, phrases, or names into artistic expressions. These designs can feature various fonts, calligraphy styles, and decorative elements.",
  "dotwork": "Dotwork tattoos use thousands of tiny dots to create intricate patterns and images. This technique, often seen in sacred geometry and mandala designs, creates stunning visual texture through precise dot placement."
};

const styleNames: Record<string, string> = {
  "traditional-american": "Traditional American",
  "japanese": "Japanese",
  "black-grey": "Black & Grey",
  "color-realism": "Color Realism",
  "portraits": "Portraits",
  "geometric": "Geometric",
  "watercolor": "Watercolor",
  "neo-traditional": "Neo-Traditional",
  "minimalist": "Minimalist",
  "tribal": "Tribal",
  "script-lettering": "Script & Lettering",
  "dotwork": "Dotwork"
};

const StyleSlideshow = () => {
  const { styleId } = useParams<{ styleId: string }>();
  
  // Get style name and images
  const styleName = styleId ? styleNames[styleId] || styleId : "Tattoo Style";
  const images = styleId && styleImages[styleId] ? styleImages[styleId] : styleImages["traditional-american"];
  const description = styleId && styleDescriptions[styleId] ? styleDescriptions[styleId] : styleDescriptions["traditional-american"];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Style Header */}
          <div className="text-center mb-12">
            <h1 className="font-cormorant text-5xl md:text-6xl font-semibold mb-4 text-orange-400">{styleName}</h1>
            <p className="text-orange-200 text-lg max-w-3xl mx-auto">
              {description}
            </p>
          </div>

          {/* Image Slideshow */}
          <div className="mb-20">
            <ImageAutoSlider />
          </div>

          {/* Style Information */}
          <div className="max-w-4xl mx-auto mb-20 bg-gray-900/50 border border-orange-500/20 rounded-lg p-8">
            <h2 className="font-cormorant text-3xl md:text-4xl font-semibold mb-6 text-orange-400">About {styleName} Tattoos</h2>
            <div className="space-y-4 text-orange-200 text-lg leading-relaxed">
              <p>
                {styleName} tattoos represent one of the most distinctive and recognizable styles in the tattoo world. 
                Each piece is carefully crafted to showcase the unique characteristics that define this artistic approach.
              </p>
              <p>
                Our artists who specialize in {styleName} have years of experience perfecting the techniques that make 
                this style stand out. They understand the nuances of line work, shading, color application, and 
                composition that are essential for creating authentic {styleName} pieces.
              </p>
              <p>
                When you book a consultation for a {styleName} tattoo, we'll work with you to develop a custom design 
                that honors the traditions of this style while incorporating your personal vision and story. Every 
                {styleName} tattoo we create is a unique piece of art that you'll be proud to carry with you for life.
              </p>
            </div>
          </div>

          {/* Booking CTA */}
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-8 md:p-12 text-center">
            <h2 className="font-cormorant text-4xl font-semibold mb-4 text-orange-400">Ready for Your {styleName} Tattoo?</h2>
            <p className="text-orange-200 text-lg mb-8 max-w-2xl mx-auto">
              Book a consultation with our specialists to discuss your {styleName} tattoo ideas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-black font-cormorant font-bold text-lg italic rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/30">
                Book Consultation
              </button>
              <button className="px-8 py-4 border border-orange-500/40 text-orange-300 hover:bg-orange-500/20 font-cormorant font-bold text-lg italic rounded-lg transition-all duration-300">
                View More Styles
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StyleSlideshow;