import React from "react";
import {
  Home,
  Briefcase,
  Mail,
  Info,
  FileText,
  Shield,
  MapPin,
  Phone,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  Heart,
  ArrowRight,
  Send,
  CircleQuestionMark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Jobs", href: "/jobs", icon: Briefcase },
    { name: "Contact", href: "/contact", icon: Mail },
    { name: "About Us", href: "/about", icon: Info },
  ];

  const legalLinks = [
    { name: "Terms of Service", href: "/terms", icon: FileText },
    { name: "Privacy Policy", href: "/privacy", icon: Shield },
    { name: "FAQ", href: "/faq", icon: CircleQuestionMark },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "#",
      color: "hover:text-slate-300",
    },
    {
      name: "Twitter",
      icon: Twitter,
      href: "#",
      color: "hover:text-slate-300",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "#",
      color: "hover:text-slate-300",
    },
    {
      name: "Instagram",
      icon: Instagram,
      href: "#",
      color: "hover:text-slate-300",
    },
    {
      name: "Youtube",
      icon: Youtube,
      href: "#",
      color: "hover:text-slate-300",
    },
  ];

  return (
    <footer className="relative bg-slate-900 text-slate-300">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-slate-600 via-slate-500 to-slate-600"></div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-white mb-2">HireBangla</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Connecting talented professionals with leading companies across
                Bangladesh. Your dream career starts here.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-slate-400 text-sm group hover:text-slate-300 transition-colors cursor-pointer">
                <MapPin
                  size={18}
                  className="shrink-0 mt-0.5 text-slate-500 group-hover:text-slate-400 transition-colors"
                />
                <span>Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-sm group hover:text-slate-300 transition-colors cursor-pointer">
                <Phone
                  size={18}
                  className="shrink-0 text-slate-500 group-hover:text-slate-400 transition-colors"
                />
                <span>+880 123 456 7890</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-sm group hover:text-slate-300 transition-colors cursor-pointer">
                <Mail
                  size={18}
                  className="shrink-0 text-slate-500 group-hover:text-slate-400 transition-colors"
                />
                <span>contact@hirebangla.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Globe size={20} className="text-slate-500" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <link.icon
                      size={16}
                      className="text-slate-500 group-hover:text-slate-300 transition-colors"
                    />
                    <span className="text-sm">{link.name}</span>
                    <ArrowRight
                      size={14}
                      className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all text-slate-400"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Shield size={20} className="text-slate-500" />
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <link.icon
                      size={16}
                      className="text-slate-500 group-hover:text-slate-300 transition-colors"
                    />
                    <span className="text-sm">{link.name}</span>
                    <ArrowRight
                      size={14}
                      className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all text-slate-400"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Send size={20} className="text-slate-500" />
              Newsletter
            </h4>
            <p className="text-slate-400 text-sm mb-4">
              Subscribe to get the latest job updates and career tips.
            </p>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-slate-800 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:border-slate-500 focus:ring-slate-500"
                />
                <Button className="bg-slate-700 hover:bg-slate-600 text-white shrink-0 transition-colors">
                  <Send size={16} />
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className={`p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-all ${social.color}`}
                aria-label={social.name}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-slate-500 text-sm">
            <span>© {currentYear} HireBangla. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Made with{" "}
              <Heart size={14} className="text-slate-400 fill-slate-400" /> in
              Bangladesh
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-slate-700 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-slate-800 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Footer;
