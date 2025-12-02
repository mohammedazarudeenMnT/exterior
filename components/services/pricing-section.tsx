"use client";

import { motion } from "framer-motion";
import { 
  Check, 
  Star, 
  ArrowRight, 
  Building2, 
  Crown, 
  Zap 
} from "lucide-react";

export default function PricingSection() {
  const packages = [
    {
      name: "Basic",
      icon: Building2,
      price: "Starting from ₹150",
      unit: "per sq ft",
      description: "Perfect for residential projects and small commercial buildings",
      features: [
        "Standard ACP panels",
        "Basic color options",
        "Standard installation",
        "1-year warranty",
        "Basic maintenance guide",
        "Email support"
      ],
      popular: false,
      color: "from-slate-500 to-slate-600"
    },
    {
      name: "Professional",
      icon: Star,
      price: "Starting from ₹220",
      unit: "per sq ft",
      description: "Ideal for commercial buildings and premium residential projects",
      features: [
        "Premium ACP panels",
        "Wide color selection",
        "Professional installation",
        "3-year warranty",
        "Maintenance package",
        "Priority support",
        "3D visualization",
        "Custom patterns"
      ],
      popular: true,
      color: "from-primary to-blue-600"
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: "Custom Quote",
      unit: "based on requirements",
      description: "Comprehensive solution for large-scale commercial and industrial projects",
      features: [
        "Premium materials",
        "Unlimited customization",
        "Expert installation team",
        "5-year warranty",
        "Complete maintenance",
        "24/7 support",
        "Project management",
        "Quality certification",
        "Performance guarantee"
      ],
      popular: false,
      color: "from-purple-500 to-purple-600"
    }
  ];

  const addOns = [
    {
      name: "Fire-Resistant Coating",
      price: "₹25/sq ft",
      description: "Enhanced fire safety compliance"
    },
    {
      name: "Thermal Insulation",
      price: "₹35/sq ft", 
      description: "Improved energy efficiency"
    },
    {
      name: "Custom Color Matching",
      price: "₹500 per color",
      description: "Exact brand color replication"
    },
    {
      name: "Express Installation",
      price: "20% premium",
      description: "Faster project completion"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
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
              Pricing
            </span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 lg:text-5xl">
            Transparent Pricing
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Choose the package that best fits your project needs. All prices include 
            materials, installation, and warranty coverage.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden rounded-2xl border-2 ${
                pkg.popular 
                  ? 'border-primary shadow-xl scale-105' 
                  : 'border-slate-200 hover:border-slate-300'
              } bg-white p-8 transition-all duration-300 hover:shadow-lg`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-1 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">
                    <Zap className="size-3" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Header */}
              <div className="text-center space-y-4 mb-8">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${pkg.color} text-white`}>
                  <pkg.icon className="size-6" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{pkg.name}</h3>
                  <p className="text-slate-600 text-sm mt-2">{pkg.description}</p>
                </div>

                <div className="space-y-1">
                  <div className="text-4xl font-bold text-slate-900">{pkg.price}</div>
                  <div className="text-sm text-slate-500">{pkg.unit}</div>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="size-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button className={`w-full rounded-lg py-3 px-6 text-sm font-medium transition-all ${
                pkg.popular
                  ? 'bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}>
                {pkg.name === 'Enterprise' ? 'Contact Sales' : 'Get Quote'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-slate-900 mb-2">
              Optional Add-ons
            </h3>
            <p className="text-slate-600">
              Enhance your project with these additional services
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {addOns.map((addon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-between p-4 rounded-lg bg-white border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="font-medium text-slate-900">{addon.name}</div>
                  <div className="text-sm text-slate-600">{addon.description}</div>
                </div>
                <div className="text-lg font-semibold text-primary">
                  {addon.price}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-slate-900">
              Need a Custom Quote?
            </h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Every project is unique. Contact us for a personalized quote based on 
              your specific requirements and site conditions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary/90 hover:shadow-lg">
                Get Custom Quote
                <ArrowRight className="size-4" />
              </button>
              <button className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-all hover:bg-slate-50">
                Schedule Site Visit
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}