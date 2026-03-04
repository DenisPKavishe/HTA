import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About Us", href: "#" },
    { name: "Our Guides", href: "#" },
    { name: "Booking Policy", href: "#" },
    { name: "Travel Blog", href: "#" }
  ];

  const socialLinks = [
    { name: "Instagram", icon: "", href: "#" },
    { name: "Facebook", icon: "", href: "#" },
    { name: "Telegram", icon: "", href: "#" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" }
  ];

  // Google Maps embed URL for Arusha, Tanzania
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.3585543135!2d36.58292495!3d-3.3687164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18371f3e29b3d3e1%3A0x8c3b1f3e29b3d3e1!2sArusha%2C%20Tanzania!5e0!3m2!1sen!2sus!4v1647890123456!5m2!1sen!2sus";

  return (
    <footer className="bg-slate-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content with Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h2 className="text-3xl font-bold text-sky-400 mb-4">HedescoToursAgency</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Sustainable, luxury, and authentic Tanzanian safari experiences. We take you closer to nature than ever before.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-sky-400">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-sky-400 transition-colors text-sm inline-block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-sky-400">Contact</h3>
            <address className="not-italic text-gray-300 text-sm space-y-3">
              <p className="flex items-start gap-2">
                <span className="text-sky-400 mt-0.5"></span>
                <span>Arusha, Tanzania, East Africa</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-sky-400"></span>
                <a href="tel:+255746965913" className="hover:text-sky-400 transition-colors">
                  +255 746 965 913
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-sky-400"></span>
                <a href="mailto:zooperk2g@gmail.com" className="hover:text-sky-400 transition-colors break-all">
                  zooperk2g@gmail.com
                </a>
              </p>
            </address>
          </div>

          {/* Social Column */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-sky-400">Follow Our Journey</h3>
            <ul className="space-y-3">
              {socialLinks.map((social, index) => (
                <li key={index}>
                  <a 
                    href={social.href}
                    className="flex items-center gap-3 text-gray-300 hover:text-sky-400 transition-colors text-sm group w-fit"
                  >
                    <span className="text-lg">{social.icon}</span>
                    <span>{social.name}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Map Column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-sky-400">Find Us</h3>
            <div className="bg-gray-800 rounded-lg overflow-hidden h-48 w-full shadow-lg">
              <iframe
                title="HedescoToursAgency Location in Arusha, Tanzania"
                src={mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-2">
                <span className="text-sky-400 text-xs"></span>
                <p className="text-gray-400 text-xs">
                  Arusha, Tanzania
                </p>
              </div>
              <a 
                href="https://maps.google.com/?q=Arusha,Tanzania" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sky-400 text-xs hover:text-sky-300 transition-colors inline-flex items-center gap-1"
              >
                Get directions 
                <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Flex Layout */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-400 text-sm order-2 md:order-1 text-center md:text-left">
              &copy; {currentYear} HedescoToursAgency. All rights reserved.
            </p>
            
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 order-1 md:order-2">
              {legalLinks.map((link, index) => (
                <React.Fragment key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-gray-400 hover:text-sky-400 transition-colors text-sm whitespace-nowrap"
                  >
                    {link.name}
                  </Link>
                  {index < legalLinks.length - 1 && (
                    <span className="text-gray-600 text-sm hidden md:inline">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;