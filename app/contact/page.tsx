"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  Star,
  Award,
  Users,
  Copy,
  Check,
} from "lucide-react";

export default function ContactPage() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-slate-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <span className="text-primary font-bold tracking-wide uppercase text-lg">
                Contact Us
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight">
              Let's Transform Your{" "}
              <span className="text-primary">Building</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed mb-12">
              Ready to enhance your property with expert ACP cladding? Get in
              touch for a free consultation and detailed quote.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: CheckCircle, value: "500+", label: "Projects" },
                { icon: Star, value: "98%", label: "Satisfaction" },
                { icon: Award, value: "15+", label: "Years" },
                { icon: Users, value: "50+", label: "Experts" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-white rounded-3xl shadow-lg flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-10 h-10 text-primary" />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Get in Touch
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed">
                  We're here to help with your ACP cladding project. Contact us
                  using any of the methods below.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-8">
                {/* Phone */}
                <div className="group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <Phone className="w-7 h-7 text-primary group-hover:text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">
                        Call Us
                      </h3>
                      <p className="text-slate-600">Speak with our experts</p>
                    </div>
                  </div>
                  <div className="ml-18 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-semibold text-slate-900">
                        +1 (555) 123-4567
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          copyToClipboard("+1 (555) 123-4567", "phone1")
                        }
                      >
                        {copiedField === "phone1" ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    <p className="text-slate-500">Monday - Friday, 8AM - 6PM</p>
                  </div>
                </div>

                {/* Email */}
                <div className="group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <Mail className="w-7 h-7 text-primary group-hover:text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">
                        Email Us
                      </h3>
                      <p className="text-slate-600">Get detailed quotes</p>
                    </div>
                  </div>
                  <div className="ml-18 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-semibold text-slate-900">
                        info@facadedesign.com
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          copyToClipboard("info@facadedesign.com", "email")
                        }
                      >
                        {copiedField === "email" ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    <p className="text-slate-500">We respond within 24 hours</p>
                  </div>
                </div>

                {/* Location */}
                <div className="group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <MapPin className="w-7 h-7 text-primary group-hover:text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">
                        Visit Showroom
                      </h3>
                      <p className="text-slate-600">See materials & samples</p>
                    </div>
                  </div>
                  <div className="ml-18 space-y-2">
                    <p className="text-xl font-semibold text-slate-900">
                      123 Design Avenue
                      <br />
                      Business District, City 12345
                    </p>
                    <p className="text-slate-500">
                      Monday - Saturday, 9AM - 5PM
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <Button size="lg" className="text-lg px-8 py-4" asChild>
                  <a
                    href="tel:+15551234567"
                    className="flex items-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-4"
                  asChild
                >
                  <a
                    href="mailto:info@facadedesign.com"
                    className="flex items-center gap-2"
                  >
                    <Mail className="w-5 h-5" />
                    Send Email
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Google Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="p-8 border-b border-slate-200 text-center">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Our Showroom Location
                  </h3>
                  <p className="text-slate-600">
                    Visit us to see ACP materials, colors, and project samples
                  </p>
                </div>

                {/* Google Map */}
                <div className="relative h-[500px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316e5b7c5d%3A0x1234567890abcdef!2s123%20Design%20Avenue%2C%20Business%20District%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="FacadeDesign Showroom Location"
                  />
                </div>

                {/* Map Footer */}
                <div className="p-8">
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" />
                        Address
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        123 Design Avenue
                        <br />
                        Business District
                        <br />
                        City, State 12345
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-primary" />
                        Hours
                      </h4>
                      <div className="text-slate-600 space-y-1">
                        <p>Mon - Fri: 8AM - 6PM</p>
                        <p>Saturday: 9AM - 4PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-8">
                    <h4 className="font-bold text-slate-900 mb-4 text-center">
                      What You'll Find at Our Showroom
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        "ACP Panel Samples",
                        "Color & Finish Options",
                        "Project Photo Gallery",
                        "Design Consultation",
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-slate-600"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-sm font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex gap-4">
                    <Button size="lg" className="flex-1" asChild>
                      <a
                        href="https://maps.google.com/?q=123+Design+Avenue,+Business+District,+City+12345"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <MapPin className="w-5 h-5" />
                        Get Directions
                      </a>
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      className="flex-1"
                      asChild
                    >
                      <a
                        href="tel:+15551234567"
                        className="flex items-center justify-center gap-2"
                      >
                        <Phone className="w-5 h-5" />
                        Call Us
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-40 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex gap-4 flex-col items-start mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
              <Award className="w-4 h-4" />
              Premium Service
            </div>
            <div className="flex gap-2 flex-col">
              <h2 className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular">
                Why Choose Our ACP{" "}
                <span className="text-primary">Cladding Services?</span>
              </h2>
              <p className="text-lg max-w-xl lg:max-w-xl leading-relaxed tracking-tight text-muted-foreground">
                We deliver exceptional ACP cladding solutions with unmatched
                quality, expertise, and customer service.
              </p>
            </div>
          </motion.div>

          <div className="flex gap-10 pt-12 flex-col w-full">
            <div className="grid grid-cols-1 items-start lg:grid-cols-3 gap-10">
              {[
                {
                  title: "ISO-Certified Materials",
                  description:
                    "We use only premium, ISO-certified ACP panels that meet international quality standards for durability and safety.",
                },
                {
                  title: "Expert Installation Team",
                  description:
                    "Our certified specialists have 15+ years of experience in ACP cladding installation across 500+ projects.",
                },
                {
                  title: "10-Year Warranty",
                  description:
                    "Comprehensive warranty coverage on all materials and workmanship, giving you complete peace of mind.",
                },
                {
                  title: "3D Design & CAD Support",
                  description:
                    "Advanced 3D modeling and technical drawings help you visualize your project before installation begins.",
                },
                {
                  title: "On-Time Delivery",
                  description:
                    "100% on-time project completion record. We respect your schedule and deliver exactly when promised.",
                },
                {
                  title: "Zero Safety Incidents",
                  description:
                    "Rigorous safety protocols and training ensure a perfect safety record across all our projects.",
                },
                {
                  title: "24/7 Customer Support",
                  description:
                    "Round-the-clock support team available to answer questions and address concerns at any time.",
                },
                {
                  title: "50+ Color Options",
                  description:
                    "Extensive color palette with custom matching services to perfectly complement your building design.",
                },
                {
                  title: "Competitive Pricing",
                  description:
                    "Premium quality at fair prices with transparent quotes and no hidden fees or surprise charges.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-row gap-6 w-full items-start"
                >
                  <CheckCircle className="w-6 h-6 mt-1 text-primary flex-shrink-0" />
                  <div className="flex flex-col gap-1">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-muted rounded-2xl p-8 md:p-12 text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Ready to Transform Your Building?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join 500+ satisfied clients who chose our premium ACP cladding
              services. Get a free consultation and detailed quote today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="tel:+15551234567" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call for Free Quote
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/portfolio" className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  View Our Projects
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed">
              Contact us today for a free consultation and see how we can
              transform your building with premium ACP cladding solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="text-xl px-12 py-6 shadow-xl"
                asChild
              >
                <a href="tel:+15551234567" className="flex items-center gap-3">
                  <Phone className="w-6 h-6" />
                  Call for Free Quote
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="text-xl px-12 py-6 bg-white hover:bg-slate-50"
                asChild
              >
                <a href="/portfolio" className="flex items-center gap-3">
                  <Building2 className="w-6 h-6" />
                  View Our Work
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
