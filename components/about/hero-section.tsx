"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  Award,
  Users,
  Building2,
  CheckCircle,
} from "lucide-react";

export default function HeroSection() {
  const stats = [
    {
      icon: <Building2 className="h-5 w-5" />,
      value: "500+",
      label: "Projects Completed",
    },
    {
      icon: <Users className="h-5 w-5" />,
      value: "15+",
      label: "Years Experience",
    },
    {
      icon: <CheckCircle className="h-5 w-5" />,
      value: "98%",
      label: "Client Satisfaction",
    },
    {
      icon: <Award className="h-5 w-5" />,
      value: "12+",
      label: "Industry Awards",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-slate-100 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-4 h-4 bg-primary/20 rounded-full animate-pulse hidden lg:block" />
      <div className="absolute top-40 right-32 w-3 h-3 bg-primary/30 rounded-sm transform rotate-45 hidden lg:block" />
      <div className="absolute bottom-32 left-20 w-2 h-8 bg-primary/20 hidden lg:block" />
      <div className="absolute bottom-20 left-32 w-6 h-2 bg-primary/30 hidden lg:block" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Users className="h-4 w-4" />
              <span>About ACP Pro Cladding Solutions</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
            >
              Building Excellence
              <br />
              <span className="text-primary">Since 2009</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Founded with a vision to revolutionize building exteriors, ACP Pro
              has grown from a small team of passionate professionals to India's
              leading ACP cladding specialists. Our commitment to quality,
              innovation, and customer satisfaction drives everything we do.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <Button size="lg" className="gap-2 group">
                <span>Meet Our Team</span>
                <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <span>Our Story</span>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                    <div className="text-primary">{stat.icon}</div>
                    <div className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            {/* Main Project Image */}
            <div className="relative bg-white rounded-2xl p-4 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src="/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg"
                alt="Premium ACP Cladding Project"
                className="w-full h-[300px] md:h-[400px] object-cover rounded-xl"
              />

              {/* Company Info Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      ACP Pro Cladding Solutions
                    </h3>
                    <p className="text-sm text-gray-600">
                      Transforming Buildings Since 2009
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">500+</div>
                    <div className="text-xs text-gray-500">Projects</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Before/After Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -top-4 -left-4 bg-white rounded-lg p-3 shadow-lg border"
            >
              <div className="text-xs text-gray-500 mb-1">Before</div>
              <img
                src="/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg"
                alt="Before transformation"
                className="w-16 h-12 object-cover rounded"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -bottom-4 -right-4 bg-primary text-white rounded-lg p-3 shadow-lg"
            >
              <div className="text-xs text-primary-foreground/80 mb-1">
                After
              </div>
              <img
                src="/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg"
                alt="After transformation"
                className="w-16 h-12 object-cover rounded"
              />
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-primary" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-8 h-8 bg-yellow-400/20 rounded-lg transform rotate-45" />
          </motion.div>
        </div>
      </div>

      {/* Trust Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-4xl px-6"
      >
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border">
          <div className="text-center text-sm text-gray-600 mb-3">
            Our commitment to excellence and innovation
          </div>
          <div className="flex items-center justify-center gap-8 opacity-60">
            {[
              "Founded 2009",
              "Expert Team",
              "Quality First",
              "Customer Focus",
              "Innovation Driven",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-xs font-medium text-gray-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
