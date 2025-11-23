import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/config";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-orange-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-cormorant text-2xl font-semibold mb-4 text-orange-400">{STUDIO_CONFIG.name}</h3>
            <p className="text-orange-200">{STUDIO_CONFIG.tagline}</p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-cormorant text-xl font-medium mb-4 text-orange-400">Contact</h4>
            <div className="space-y-3 text-orange-200">
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-orange-500" />
                <a href={`tel:${STUDIO_CONFIG.phone}`} className="hover:text-orange-400 transition-colors">
                  {STUDIO_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-orange-500" />
                <a href={`mailto:${STUDIO_CONFIG.email}`} className="hover:text-orange-400 transition-colors">
                  {STUDIO_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="text-orange-500 mt-1 flex-shrink-0" />
                <span>{STUDIO_CONFIG.address}</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-cormorant text-xl font-medium mb-4 text-orange-400">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href={STUDIO_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-300 hover:text-orange-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href={STUDIO_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-300 hover:text-orange-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a
                href={STUDIO_CONFIG.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-300 hover:text-orange-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-orange-500/20 text-center text-orange-300">
          <p>&copy; {new Date().getFullYear()} {STUDIO_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
