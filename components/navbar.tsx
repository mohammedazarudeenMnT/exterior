"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Building2, Menu, X, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Helper function to check if a link is active
  const isActiveLink = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm"
            : "bg-black/20 backdrop-blur-md border-b border-white/10"
        )}
      >
        <nav className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div
                className={cn(
                  "p-2.5 rounded-xl transition-all duration-300 group-hover:scale-105",
                  isScrolled
                    ? "bg-primary/10 group-hover:bg-primary/20"
                    : "bg-white/10 group-hover:bg-white/20"
                )}
              >
                <Building2
                  className={cn(
                    "h-6 w-6 transition-colors",
                    isScrolled ? "text-primary" : "text-white"
                  )}
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={cn(
                    "text-xl font-bold transition-colors",
                    isScrolled ? "text-gray-900" : "text-white"
                  )}
                  style={{
                    fontFamily: "var(--display-family), system-ui, sans-serif",
                  }}
                >
                  ACP Pro
                </span>
                <span
                  className={cn(
                    "text-xs font-medium transition-colors",
                    isScrolled ? "text-gray-600" : "text-white/70"
                  )}
                  style={{
                    fontFamily: "var(--text-family), system-ui, sans-serif",
                  }}
                >
                  Cladding Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <Link
                href="/services"
                className={cn(
                  "relative text-sm font-medium transition-colors",
                  isActiveLink("/services")
                    ? isScrolled
                      ? "text-primary"
                      : "text-white"
                    : isScrolled
                    ? "text-gray-700 hover:text-primary"
                    : "text-white/80 hover:text-white"
                )}
              >
                Services
                {isActiveLink("/services") && (
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 right-0 h-0.5 rounded-full transition-colors",
                      isScrolled ? "bg-primary" : "bg-white"
                    )}
                  />
                )}
              </Link>

              <Link
                href="/portfolio"
                className={cn(
                  "relative text-sm font-medium transition-colors",
                  isActiveLink("/portfolio")
                    ? isScrolled
                      ? "text-primary"
                      : "text-white"
                    : isScrolled
                    ? "text-gray-700 hover:text-primary"
                    : "text-white/80 hover:text-white"
                )}
              >
                Portfolio
                {isActiveLink("/portfolio") && (
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 right-0 h-0.5 rounded-full transition-colors",
                      isScrolled ? "bg-primary" : "bg-white"
                    )}
                  />
                )}
              </Link>
              <Link
                href="/about"
                className={cn(
                  "relative text-sm font-medium transition-colors",
                  isActiveLink("/about")
                    ? isScrolled
                      ? "text-primary"
                      : "text-white"
                    : isScrolled
                    ? "text-gray-700 hover:text-primary"
                    : "text-white/80 hover:text-white"
                )}
              >
                About
                {isActiveLink("/about") && (
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 right-0 h-0.5 rounded-full transition-colors",
                      isScrolled ? "bg-primary" : "bg-white"
                    )}
                  />
                )}
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "relative text-sm font-medium transition-colors",
                  isActiveLink("/contact")
                    ? isScrolled
                      ? "text-primary"
                      : "text-white"
                    : isScrolled
                    ? "text-gray-700 hover:text-primary"
                    : "text-white/80 hover:text-white"
                )}
              >
                Contact
                {isActiveLink("/contact") && (
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 right-0 h-0.5 rounded-full transition-colors",
                      isScrolled ? "bg-primary" : "bg-white"
                    )}
                  />
                )}
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="tel:+1234567890"
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all hover:scale-105",
                  isScrolled
                    ? "text-gray-700 hover:bg-gray-100"
                    : "text-white/80 hover:bg-white/10"
                )}
              >
                <Phone className="h-4 w-4" />
                Call Now
              </Link>
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all hover:scale-105 shadow-lg"
              >
                Get Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2 rounded-lg transition-colors",
                isScrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              )}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="container mx-auto px-4 py-6">
              <div className="space-y-6">
                {/* Main Navigation */}
                <div className="space-y-2">
                  <Link
                    href="/services"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "relative block px-3 py-2 text-lg font-medium transition-colors",
                      isActiveLink("/services")
                        ? "text-primary bg-primary/10 rounded-lg"
                        : "text-gray-900 hover:text-primary"
                    )}
                  >
                    Services
                    {isActiveLink("/services") && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                    )}
                  </Link>
                  <Link
                    href="/portfolio"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "relative block px-3 py-2 text-lg font-medium transition-colors",
                      isActiveLink("/portfolio")
                        ? "text-primary bg-primary/10 rounded-lg"
                        : "text-gray-900 hover:text-primary"
                    )}
                  >
                    Portfolio
                    {isActiveLink("/portfolio") && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                    )}
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "relative block px-3 py-2 text-lg font-medium transition-colors",
                      isActiveLink("/about")
                        ? "text-primary bg-primary/10 rounded-lg"
                        : "text-gray-900 hover:text-primary"
                    )}
                  >
                    About
                    {isActiveLink("/about") && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                    )}
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "relative block px-3 py-2 text-lg font-medium transition-colors",
                      isActiveLink("/contact")
                        ? "text-primary bg-primary/10 rounded-lg"
                        : "text-gray-900 hover:text-primary"
                    )}
                  >
                    Contact
                    {isActiveLink("/contact") && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                    )}
                  </Link>
                </div>

                {/* Contact Actions */}
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex flex-col gap-3">
                    <Link
                      href="tel:+1234567890"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Phone className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium text-gray-900">
                          Call Now
                        </div>
                        <div className="text-sm text-gray-600">
                          +1 (234) 567-8900
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="mailto:info@acppro.com"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Mail className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium text-gray-900">
                          Email Us
                        </div>
                        <div className="text-sm text-gray-600">
                          info@acppro.com
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full px-6 py-3 bg-primary text-white rounded-lg font-medium text-center hover:bg-primary/90 transition-colors"
                    >
                      Get Free Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
