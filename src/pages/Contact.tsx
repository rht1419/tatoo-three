import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, MapPin, Mail, MessageCircle } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/config";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const whatsappMessage = encodeURIComponent(
    `Hello ${STUDIO_CONFIG.name}, I would like to book a consultation.`
  );
  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsapp.replace(/\+/g, "")}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-cormorant text-5xl md:text-6xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Get In Touch</h1>
            <p className="text-orange-200 text-lg max-w-2xl mx-auto">
              Ready to bring your tattoo vision to life? Contact us today to schedule a consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8">
              <h2 className="font-cormorant text-3xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-orange-300">Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-2 bg-gray-800 border-orange-500/30 text-white placeholder:text-orange-200"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-orange-300">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2 bg-gray-800 border-orange-500/30 text-white placeholder:text-orange-200"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-orange-300">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-2 bg-gray-800 border-orange-500/30 text-white placeholder:text-orange-200"
                    placeholder="+91 99000 00000"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-orange-300">Tell us about your tattoo idea *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-2 min-h-[150px] bg-gray-800 border-orange-500/30 text-white placeholder:text-orange-200"
                    placeholder="Describe your tattoo idea, preferred style, size, and placement..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full font-cormorant text-lg bg-orange-500 hover:bg-orange-600"
                  disabled={isSubmitting}
                  size="lg"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Quick Contact */}
              <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg p-8">
                <h2 className="font-cormorant text-3xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Phone className="text-orange-500 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h3 className="font-medium mb-1 text-orange-300">Phone</h3>
                      <a
                        href={`tel:${STUDIO_CONFIG.phone}`}
                        className="text-orange-200 hover:text-orange-400 transition-colors"
                      >
                        {STUDIO_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="text-orange-500 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h3 className="font-medium mb-1 text-orange-300">Email</h3>
                      <a
                        href={`mailto:${STUDIO_CONFIG.email}`}
                        className="text-orange-200 hover:text-orange-400 transition-colors"
                      >
                        {STUDIO_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="text-orange-500 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h3 className="font-medium mb-1 text-orange-300">Address</h3>
                      <p className="text-orange-200">{STUDIO_CONFIG.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-8 text-center">
                <MessageCircle className="mx-auto mb-4 text-orange-500" size={48} />
                <h3 className="font-cormorant text-2xl font-medium mb-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Chat on WhatsApp</h3>
                <p className="text-orange-200 mb-6">
                  Get instant responses to your queries
                </p>
                <Button
                  asChild
                  size="lg"
                  className="font-cormorant text-lg bg-orange-500 hover:bg-orange-600"
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2" size={20} />
                    Message Us
                  </a>
                </Button>
              </div>

              {/* Map */}
              <div className="bg-gray-900/50 border border-orange-500/20 rounded-lg overflow-hidden">
                <iframe
                  src={STUDIO_CONFIG.googleMapsEmbed}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Studio Location"
                  className="grayscale"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
