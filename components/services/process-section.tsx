"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  MessageSquare, 
  Ruler, 
  Palette, 
  Wrench, 
  CheckCircle,
  ArrowRight,
  Zap,
  Clock
} from "lucide-react";

export default function ProcessSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const autoPlayInterval = 4000;

  const features = [
    { 
      step: 'Step 1', 
      title: 'Discovery & Consultation',
      content: 'We start with a comprehensive site assessment and requirement analysis to understand your vision and create the perfect ACP cladding solution.', 
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: MessageSquare,
      duration: "1-2 days",
      details: ["Site Assessment", "Requirement Analysis", "Budget Planning"]
    },
    { 
      step: 'Step 2',
      title: 'Design & Engineering',
      content: 'Our design team creates detailed 3D visualizations, technical drawings, and engineering specifications tailored to your building.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Ruler,
      duration: "3-5 days",
      details: ["3D Modeling", "Technical Drawings", "Material Specifications"]
    },
    { 
      step: 'Step 3',
      title: 'Material Selection',
      content: 'Choose from our extensive range of premium ACP materials, colors, and finishes with expert color matching services.',
      image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Palette,
      duration: "1-2 days",
      details: ["Color Matching", "Material Selection", "Quality Verification"]
    },
    { 
      step: 'Step 4',
      title: 'Professional Installation',
      content: 'Our certified installation team executes the project with precision, ensuring every panel is perfectly aligned and securely fastened.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Wrench,
      duration: "5-15 days",
      details: ["Site Preparation", "Precision Installation", "Quality Control"]
    },
    { 
      step: 'Step 5',
      title: 'Completion & Support',
      content: 'Final inspection, project handover, and comprehensive warranty coverage with ongoing maintenance support.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: CheckCircle,
      duration: "1 day",
      details: ["Final Inspection", "Project Handover", "Warranty Coverage"]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100));
      } else {
        setCurrentStep((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [progress, features.length, autoPlayInterval]);

  return (
    <section className="w-full bg-gradient-to-br from-slate-50 via-white to-slate-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Process
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
            Your ACP Journey Starts Here
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Follow our proven 5-step process that transforms your building's exterior with premium ACP cladding solutions.
          </p>
        </motion.div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-12">
          {/* Steps List */}
          <div className="order-2 md:order-1 space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-6 md:gap-8 cursor-pointer"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: index === currentStep ? 1 : 0.3 }}
                transition={{ duration: 0.5 }}
                onClick={() => setCurrentStep(index)}
              >
                {/* Step Indicator */}
                <motion.div
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    index === currentStep
                      ? "bg-primary border-primary text-white scale-110 shadow-lg"
                      : index < currentStep
                      ? "bg-emerald-500 border-emerald-500 text-white"
                      : "bg-white border-slate-300 text-slate-400"
                  }`}
                  whileHover={{ scale: 1.1 }}
                >
                  {index < currentStep ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : index === currentStep ? (
                    <feature.icon className="w-6 h-6" />
                  ) : (
                    <span className="text-lg font-semibold">{index + 1}</span>
                  )}
                </motion.div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl md:text-2xl font-semibold">
                      {feature.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                      <Clock className="w-3 h-3" />
                      {feature.duration}
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mb-3">
                    {feature.content}
                  </p>
                  
                  {/* Progress Bar for Active Step */}
                  {index === currentStep && (
                    <div className="w-full bg-slate-200 rounded-full h-1 mb-3">
                      <motion.div
                        className="bg-primary h-1 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                  )}

                  {/* Details */}
                  <div className="flex flex-wrap gap-2">
                    {feature.details.map((detail, detailIndex) => (
                      <span
                        key={detailIndex}
                        className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Image Display */}
          <div className="order-1 md:order-2 relative h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-2xl shadow-2xl">
            <AnimatePresence mode="wait">
              {features.map(
                (feature, index) =>
                  index === currentStep && (
                    <motion.div
                      key={index}
                      className="absolute inset-0 rounded-2xl overflow-hidden"
                      initial={{ y: 100, opacity: 0, rotateX: -20 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -100, opacity: 0, rotateX: 20 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <img
                        src={feature.image}
                        alt={feature.step}
                        className="w-full h-full object-cover transition-transform transform hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      
                      {/* Image Overlay Info */}
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <feature.icon className="w-5 h-5 text-primary" />
                            <span className="font-semibold text-slate-900">{feature.step}</span>
                          </div>
                          <h4 className="text-lg font-bold text-slate-900 mb-1">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-slate-600">
                            {feature.content.substring(0, 80)}...
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ),
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Manual Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? "bg-primary scale-125"
                  : "bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all hover:shadow-lg"
          >
            Start Your ACP Project
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}