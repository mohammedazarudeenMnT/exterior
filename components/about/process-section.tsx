"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  ClipboardList, 
  Ruler, 
  Wrench, 
  CheckCircle, 
  ArrowRight,
  Phone,
  Calendar,
  Shield,
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProcessSection() {
  const processSteps = [
    {
      icon: ClipboardList,
      title: "Initial Consultation",
      description: "Site assessment & design consultation",
      benefits: [
        "Comprehensive site evaluation",
        "Material selection guidance", 
        "Detailed cost estimation",
        "Timeline planning"
      ]
    },
    {
      icon: Ruler,
      title: "Design & Planning", 
      description: "3D visualization & technical drawings",
      benefits: [
        "3D architectural visualization",
        "Technical drawing creation",
        "Permit application handling",
        "Material procurement"
      ]
    },
    {
      icon: Wrench,
      title: "Professional Installation",
      description: "Expert craftsmanship & quality materials",
      benefits: [
        "Certified installation team",
        "Premium ACP materials",
        "Safety protocol adherence",
        "Real-time progress updates"
      ]
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Final inspection & warranty coverage",
      benefits: [
        "Thorough quality inspection",
        "Client walkthrough session",
        "Comprehensive warranty",
        "Maintenance documentation"
      ]
    },
    {
      icon: Shield,
      title: "Ongoing Support",
      description: "Maintenance & customer service",
      benefits: [
        "Regular maintenance checks",
        "24/7 customer support",
        "Warranty claim handling",
        "Performance monitoring"
      ]
    },
    {
      icon: Sparkles,
      title: "Project Completion",
      description: "Final delivery & documentation",
      benefits: [
        "Project completion certificate",
        "Performance documentation",
        "Client satisfaction survey",
        "Future upgrade planning"
      ]
    }
  ];

  const ProcessCard = ({ icon: Icon, title, description, benefits, className }: {
    icon: React.ElementType;
    title: string;
    description: string;
    benefits: string[];
    className?: string;
  }) => (
    <motion.div 
      className={cn(
        "group relative w-full rounded-xl border bg-card p-6 transition-all duration-300 hover:border-primary/60 hover:shadow-lg cursor-pointer",
        className
      )}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {/* Decorative Elements */}
      <div className="absolute -left-[1px] top-1/2 hidden h-1/2 w-px -translate-y-1/2 bg-border transition-colors group-hover:bg-primary/60 md:block" />
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-border transition-colors group-hover:bg-primary/60 md:hidden" />

      {/* Icon Container */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border bg-background text-primary shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
        <Icon className="h-6 w-6" />
      </div>

      {/* Content */}
      <div className="flex flex-col">
        <h3 className="mb-2 text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>

        {/* Benefits List */}
        <ul className="space-y-2">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="flex h-3 w-3 flex-shrink-0 items-center justify-center rounded-full bg-primary/20">
                <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
              </div>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );

  return (
    <section className="w-full bg-gradient-to-b from-white to-slate-50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div 
          className="mx-auto mb-16 max-w-4xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            OUR MODEL
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Our Proven Process
          </h2>
          <p className="text-lg text-muted-foreground">
            We follow a systematic approach using proven methodologies to deliver exceptional 
            ACP cladding results on time and within budget.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-3 md:gap-8 lg:gap-16">
          {/* Left Content */}
          <motion.div 
            className="flex flex-col items-start justify-center text-center md:col-span-1 md:text-left"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="mb-4 text-2xl font-bold tracking-tight text-foreground">
                Why Our Process Works
              </h3>
              <p className="mb-6 text-base text-muted-foreground leading-relaxed">
                Our time-tested methodology combines industry expertise with innovative 
                techniques to ensure every ACP cladding project exceeds expectations.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center md:text-left">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div className="text-center md:text-left">
                  <div className="text-2xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">On-Time</div>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="hover:scale-110 duration-300 transition-all cursor-pointer group"
            >
              Start Your Project
              <ArrowUpRight className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Right Content - Process Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-2">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProcessCard {...step} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Step Indicators with Connecting Line */}
        <motion.div 
          className="relative mx-auto mt-16 w-full max-w-4xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div
            aria-hidden="true"
            className="absolute left-[8.33%] top-1/2 h-0.5 w-[83.33%] -translate-y-1/2 bg-gradient-to-r from-primary via-primary/50 to-primary"
          />
          <div className="relative grid grid-cols-6 gap-4">
            {processSteps.map((_, index) => (
              <motion.div
                key={index}
                className="flex h-8 w-8 items-center justify-center justify-self-center rounded-full bg-primary font-semibold text-primary-foreground ring-4 ring-background shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ 
                  duration: 0.3, 
                  delay: 0.6 + index * 0.1,
                  type: "spring",
                  stiffness: 200
                }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.2 }}
              >
                {index + 1}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-20 bg-gray-900 text-white p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-medium mb-2">Ready to Transform Your Building?</h3>
            <p className="text-white/80">
              Let's discuss your ACP cladding project and create a customized solution that exceeds your expectations.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-gray-900 group"
            >
              <Phone className="size-4 mr-2" />
              Schedule Consultation
              <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="ghost" 
              className="text-white hover:bg-white/10"
            >
              View Portfolio
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}