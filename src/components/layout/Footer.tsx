import { Link } from 'react-router-dom';
import { CircleDot, Instagram, Youtube, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-footer-dark text-white pt-20 pb-10 relative mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary group-hover:rotate-12 transition-transform">
                <CircleDot className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-none">MK CRICKET</span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-primary-light">Academy</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed italic">
              "Cricket Coaching — The MK Way. Nurturing future legends starting today."
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://wa.me/917021050443" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg mb-6 text-primary-light">Quick Links</h3>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/success-stories" className="hover:text-white transition-colors">Success Stories</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Latest Blog</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-heading text-lg mb-6 text-primary-light">Programs</h3>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><Link to="/programs" className="hover:text-white transition-colors">U-12 Foundation</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">U-16 Elite Group</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Women's Cricket</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">1-to-1 Specialized</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Weekend Camps</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg mb-6 text-primary-light">Contact Info</h3>
            <ul className="space-y-4 text-white/70 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary-light shrink-0" />
                <span>Central Ground, Court Naka, Thane (W), MH</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-primary-light shrink-0" />
                <span>mkcricketacademy20@gmail.com</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-primary-light shrink-0" />
                <span>+91 70210 50443</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-white/40 text-xs">
          <p>© 2024 MK Cricket Academy. All rights reserved.</p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/917021050443"
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl z-50 hover:bg-[#128C7E] transition-colors"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </motion.a>
    </footer>
  );
}
