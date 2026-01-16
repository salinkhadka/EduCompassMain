import React from 'react';
import {
  Facebook,
  Twitter,
  LinkedinIcon,
  Instagram
} from "lucide-react";


const NAVY = "#1a3a52";
const GOLD = "#d4af37";

// SVG Icon Components
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

export default function Footer() {
  const quickLinks = [
    { label: 'Universities', path: '/universities' },
    { label: 'Courses', path: '/courses' },
    { label: 'Scholarships', path: '/scholarships' },
    { label: 'Profile', path: '/profile' }
  ];

  const legalLinks = [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms of Service', path: '/terms-of-service' },
    { label: 'Help & Documentation', path: '/help' }
  ];

  const socialLinks = [
    { icon: Facebook, url: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: LinkedinIcon, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Instagram, url: 'https://instagram.com', label: 'Instagram' }
  ];

  return (
    <footer className="text-white" style={{ backgroundColor: NAVY }}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ color: GOLD }}>
              EduCompass
            </h3>
            <p className="text-blue-100 text-sm mb-4">
              Your trusted guide to finding the right university, navigating scholarships, and planning your educational journey with confidence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 transition-all flex items-center justify-center text-white"
                    aria-label={social.label}
                  >
                    <Icon size={18} style={{ color: NAVY }} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4" style={{ color: GOLD }}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.path} className="text-blue-100 hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-bold mb-4" style={{ color: GOLD }}>
              Legal & Support
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.path} className="text-blue-100 hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4" style={{ color: GOLD }}>
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-blue-100">
                <MailIcon />
                <a href="mailto:help@educompass.com.np" className="hover:text-white transition-colors">
                  help@educompass.com.np
                </a>
              </li>
              <li className="flex items-start gap-2 text-blue-100">
                <PhoneIcon />
                <a href="tel:014282299" className="hover:text-white transition-colors">
                  01-4282299
                </a>
              </li>
              <li className="flex items-start gap-2 text-blue-100">
                <ClockIcon />
                <span>Mon - Fri: 9:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white border-opacity-10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-blue-100 text-sm">
            © {new Date().getFullYear()} EduCompass. All rights reserved.
          </p>
          <a
            href="/help"
            className="flex items-center gap-2 px-4 py-2 rounded-lg
             border border-white border-opacity-20
             text-blue-100
             hover:bg-blue hover:bg-opacity-10
             hover:text-white
             transition-all text-sm"
          >
            <BookIcon />
            Help & Documentation
          </a>

        </div>
      </div>
    </footer>
  );
}