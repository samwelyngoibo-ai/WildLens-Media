import { Camera, Instagram, Youtube, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react';
import React, { useState } from 'react';
export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Camera className="w-8 h-8 text-emerald-400" strokeWidth={1.5} />
              <span className="text-2xl font-bold tracking-tight">CREATIVEQUEST</span>
            </div>
            <p className="text-neutral-400 mb-6 leading-relaxed max-w-md">
              Capturing nature's beauty and inspiring conservation through exceptional wildlife photography and cinematic videography worldwide.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/samngoibo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#services" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Stock Library
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Wildlife Photography
                </a>
              </li>
              <li>
                <a href="#services" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Videography
                </a>
              </li>
              <li>
                <a href="#services" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Drone & Aerial
                </a>
              </li>
              <li>
                <a href="#services" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Eco-Tourism Content
                </a>
              </li>
              <li>
                <a href="#services" className="text-neutral-400 hover:text-emerald-400 transition-colors">
                  Stock Licensing
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-12 mb-12">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold mb-3">Stay Connected</h3>
            <p className="text-neutral-400 mb-6">
              Get the latest wildlife photography tips, conservation stories, and project updates delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-12 pr-4 py-3 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg transition-all font-medium whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} WildLens Media. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-neutral-500 hover:text-emerald-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-neutral-500 hover:text-emerald-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-neutral-500 hover:text-emerald-400 transition-colors">
              Licensing
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-emerald-500 hover:bg-emerald-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-emerald-500/50 transition-all z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 text-white" />
      </button>
    </footer>
  );
}

