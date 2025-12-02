"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { 
  Paintbrush, 
  Building2, 
  Ruler, 
  Shield, 
  Wrench, 
  Palette,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function ServicesGrid() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      name: "ACP Cladding",
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      icon: Paintbrush,
      description: "Premium aluminum composite panel solutions with superior durability and modern aesthetics.",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      name: "Facade Design",
      imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      icon: Building2,
      description: "Custom facade design services that transform buildings into architectural masterpieces.",
      color: "from-emerald-500/20 to-green-500/20"
    },
    {
      name: "Color Consultation",
      imageUrl: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      icon: Palette,
      description: "Expert color matching and selection to achieve the perfect aesthetic for your project.",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      name: "Technical Consultation",
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      icon: Ruler,
      description: "Professional guidance on materials, installation methods, and project planning.",
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      name: "Installation Services",
      imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      icon: Wrench,
      description: "Expert installation with precision and attention to detail for lasting results.",
      color: "from-red-500/20 to-rose-500/20"
    },
    {
      name: "Maintenance & Support",
      imageUrl: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      icon: Shield,
      description: "Ongoing maintenance services to keep your facade looking pristine year after year.",
      color: "from-teal-500/20 to-cyan-500/20"
    }
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section 
      ref={containerRef}
      className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden"
    >
      {/* Floating Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-primary/10 to-blue-500/10"
            animate={{
              x: [
                `${20 + i * 15}%`,
                `${30 + i * 12}%`,
                `${15 + i * 18}%`,
                `${20 + i * 15}%`,
              ],
              y: [
                `${10 + i * 15}%`,
                `${25 + i * 12}%`,
                `${35 + i * 10}%`,
                `${10 + i * 15}%`,
              ],
              scale: [1, 1.2, 1.1, 1],
            }}
            transition={{
              duration: 25 + i * 3,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatType: 'loop',
            }}
            style={{
              width: `${60 + i * 25}px`,
              height: `${60 + i * 25}px`,
              filter: 'blur(12px)',
              zIndex: 0,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Our Services
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Expert ACP Solutions at Your Service
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choose from our comprehensive range of professional services—delivered by trusted experts across India.
            </p>
          </motion.div>
        </div>

        {/* Animated Grid Section */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group flex flex-col items-center justify-start gap-3 text-center relative"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { type: "spring", stiffness: 300, damping: 15 }
              }}
              style={{
                transformStyle: 'preserve-3d',
                transform: `perspective(1000px) rotateY(${mousePosition.x * 2}deg) rotateX(${mousePosition.y * 2}deg)`,
              }}
            >
              {/* Background Glow */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.2 }}
              />
              
              {/* Card Content */}
              <div className="relative bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg group-hover:shadow-2xl transition-all duration-500 w-full">
                {/* Icon Container */}
                <div className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      ease: "linear",
                      repeat: Infinity,
                    }}
                  />
                  <img
                    src={service.imageUrl}
                    alt={`${service.name} service icon`}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-full transition-transform duration-300 group-hover:scale-110 relative z-10"
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary/30"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }}
                  />
                </div>

                {/* Service Info */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Hover Icon */}
                <motion.div
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 15 }}
                >
                  <service.icon className="w-5 h-5 text-primary" />
                </motion.div>

                {/* Interactive Elements */}
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-blue-500 rounded-b-2xl"
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-blue-50 border border-primary/10 backdrop-blur-sm"
        >
          <h3 className="text-2xl font-semibold text-slate-900 mb-4">
            Ready to Transform Your Building?
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Get a free consultation and quote for your project. Our experts will help you 
            choose the perfect solution for your building's exterior.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary/90 hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white/80 backdrop-blur-sm px-6 py-3 text-sm font-medium text-slate-700 transition-all hover:bg-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Consultation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}