"use client";

import { motion } from "framer-motion";
import { 
  Shield, 
  Flame, 
  Droplets, 
  Sun, 
  Recycle, 
  Zap,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export default function MaterialsShowcase() {
  const materials = [
    {
      name: "Premium ACP",
      image: "/api/placeholder/300/200",
      description: "High-grade aluminum composite panels with superior finish",
      features: ["20-year warranty", "Weather resistant", "Fire retardant"],
      colors: ["#2563eb", "#dc2626", "#059669", "#7c3aed"]
    },
    {
      name: "Textured Panels",
      image: "/api/placeholder/300/200", 
      description: "Unique textured surfaces for enhanced visual appeal",
      features: ["Anti-fingerprint", "Easy maintenance", "Scratch resistant"],
      colors: ["#374151", "#6b7280", "#9ca3af", "#d1d5db"]
    },
    {
      name: "Metallic Finish",
      image: "/api/placeholder/300/200",
      description: "Premium metallic finishes for luxury applications",
      features: ["UV stable", "Corrosion resistant", "Premium grade"],
      colors: ["#fbbf24", "#f59e0b", "#d97706", "#92400e"]
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Durability",
      description: "Built to withstand harsh weather conditions for decades"
    },
    {
      icon: Flame,
      title: "Fire Safety",
      description: "Fire-retardant materials meeting international safety standards"
    },
    {
      icon: Droplets,
      title: "Weather Resistant",
      description: "Excellent resistance to rain, humidity, and temperature changes"
    },
    {
      icon: Sun,
      title: "UV Protection",
      description: "Advanced UV coating prevents fading and degradation"
    },
    {
      icon: Recycle,
      title: "Eco-Friendly",
      description: "Recyclable materials supporting sustainable construction"
    },
    {
      icon: Zap,
      title: "Low Maintenance",
      description: "Easy to clean and maintain with minimal ongoing costs"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-6 mb-16"
        >
          <div className="inline-block">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Materials
            </span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 lg:text-5xl">
            Premium Quality Materials
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We use only the finest materials from trusted manufacturers, ensuring 
            your facade not only looks stunning but also stands the test of time.
          </p>
        </motion.div>

        {/* Materials Grid */}
        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {materials.map((material, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-slate-400 text-sm">Material Sample</div>
                </div>
                
                {/* Color Swatches */}
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {material.colors.map((color, colorIndex) => (
                    <div
                      key={colorIndex}
                      className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {material.name}
                  </h3>
                  <p className="text-slate-600">
                    {material.description}
                  </p>
                </div>

                <ul className="space-y-2">
                  {material.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="size-4 text-emerald-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="group/btn inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                  View Samples
                  <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-white border border-slate-200 p-8"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Why Choose Our Materials?
            </h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our carefully selected materials offer unmatched performance and aesthetics
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/20 text-primary">
                  <benefit.icon className="size-6" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-slate-600 text-sm">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20"
        >
          <h3 className="text-2xl font-semibold text-slate-900 mb-4">
            Certified Quality Standards
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            All our materials meet international quality standards and certifications
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle className="size-4 text-emerald-500" />
              ISO 9001:2015
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="size-4 text-emerald-500" />
              ASTM Standards
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="size-4 text-emerald-500" />
              Fire Safety Certified
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="size-4 text-emerald-500" />
              Environmental Compliance
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}