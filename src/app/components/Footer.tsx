import { ArrowRight, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#faf9f6]">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Newsletter */}
        <div className="py-24 border-b border-[#333333]">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <h3
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-4xl lg:text-5xl font-medium mb-6"
              >
                The <span className="italic font-light">List</span>
              </h3>
              <p className="text-[#888888] font-light max-w-sm leading-relaxed">
                Receive private invitations, early access to new collections, and curated editorial content.
              </p>
            </div>
            <div className="flex border-b border-[#555555] pb-2 items-center">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-transparent focus:outline-none text-sm placeholder:text-[#555555] placeholder:uppercase placeholder:tracking-[0.2em] placeholder:text-[10px]"
              />
              <button className="p-2 hover:text-[#888888] transition-colors">
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="py-24 grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-24">
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#888888] mb-8">Boutique</h4>
            <ul className="space-y-4 text-xs text-[#faf9f6] font-light">
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Women</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Men</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Objects</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Fragrance</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#888888] mb-8">Client Services</h4>
            <ul className="space-y-4 text-xs text-[#faf9f6] font-light">
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Style Assistant</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Book Appointment</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Shipping & Returns</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Track Order</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#888888] mb-8">La Maison</h4>
            <ul className="space-y-4 text-xs text-[#faf9f6] font-light">
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Heritage</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Savoir-Faire</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Sustainability</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#888888] mb-8">Legal</h4>
            <ul className="space-y-4 text-xs text-[#faf9f6] font-light">
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Terms & Conditions</li>
              <li className="hover:text-[#888888] cursor-pointer transition-colors">Accessibility</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-8 border-t border-[#333333] flex flex-col md:flex-row items-center justify-between gap-6">
          <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-medium tracking-wide">
            AURA
          </span>

          <p className="text-[10px] text-[#555555] uppercase tracking-[0.2em]">© 2026 AURA Studio. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-[#888888] hover:text-[#faf9f6] transition-colors">
              <Instagram className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a href="#" className="text-[#888888] hover:text-[#faf9f6] transition-colors">
              <Twitter className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a href="#" className="text-[#888888] hover:text-[#faf9f6] transition-colors">
              <Facebook className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a href="#" className="text-[#888888] hover:text-[#faf9f6] transition-colors">
              <Youtube className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
