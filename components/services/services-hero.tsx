"use client";

import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, Building2 } from "lucide-react";

export default function ServicesHero() {
  return (
    <div className="w-full py-8 lg:py-28">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 items-center lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex gap-4 flex-col"
          >
            {/* Badge */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold">
                Professional Services
              </div>
            </div>
            
            {/* Main Content */}
            <div className="flex gap-4 flex-col">
              <h1 className="text-5xl md:text-7xl max-w-lg tracking-tighter text-left font-regular">
                Our Services
              </h1>
              <p className="text-xl leading-relaxed tracking-tight text-muted-foreground max-w-md text-left">
                Premium ACP cladding and comprehensive facade solutions. We deliver 
                quality craftsmanship that enhances your property's value and 
                aesthetic appeal with expert installation and ongoing support.
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-4 rounded-lg border border-input bg-background px-6 py-3 text-base font-semibold shadow-sm hover:bg-accent hover:text-accent-foreground transition-all"
              >
                Schedule Consultation <PhoneCall className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-4 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-all"
              >
                Get Free Quote <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
          
          {/* Indian Building Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Building Image */}
            <div className="relative rounded-lg overflow-hidden aspect-[3/2] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Modern Indian commercial building with ACP cladding"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              
              {/* Building Type Badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-800">
                Commercial Complex
              </div>
            </div>
            
            {/* Secondary Building Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -top-4 -left-4 w-24 h-28 rounded-lg overflow-hidden shadow-xl border-4 border-white"
            >
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Indian office building exterior"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Third Building Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-3 -right-3 w-20 h-24 rounded-lg overflow-hidden shadow-xl border-4 border-white"
            >
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Modern Indian residential building"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Stats Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-xl p-4 shadow-xl min-w-[200px]"
            >
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-primary">500+</div>
                  <div className="text-xs text-gray-600">Projects</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-primary">15+</div>
                  <div className="text-xs text-gray-600">Years</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-primary">50+</div>
                  <div className="text-xs text-gray-600">Cities</div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-1/2 -right-8 bg-primary/10 backdrop-blur-sm rounded-full p-3"
            >
              <Building2 className="w-6 h-6 text-primary" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}