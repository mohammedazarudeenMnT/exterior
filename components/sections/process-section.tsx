"use client";

import { useState } from "react";
import { ClipboardList, Pencil, Hammer, CheckCircle,ArrowRight,Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import {motion} from "framer-motion";
import { Button } from "@/components/ui/button";

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: React.ReactNode;
  image: string;
}

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState("1");

  const steps: ProcessStep[] = [
    {
      id: "1",
      title: "Consultation",
      description:
        "We discuss your vision and requirements in detail to understand your project goals and expectations.",
      details: [
        "Initial site assessment",
        "Budget discussion",
        "Material selection guidance",
        "Timeline planning",
      ],
      icon: <ClipboardList className="h-5 w-5" />,
      image: "/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg",
    },
    {
      id: "2",
      title: "Design",
      description:
        "Custom design tailored to your needs with detailed plans and material selection.",
      details: [
        "3D visualization",
        "Color and finish selection",
        "Technical drawings",
        "Approval and refinements",
      ],
      icon: <Pencil className="h-5 w-5" />,
      image:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
    },
    {
      id: "3",
      title: "Installation",
      description:
        "Professional installation by our expert team with attention to every detail.",
      details: [
        "Site preparation",
        "Precision installation",
        "Quality control checks",
        "Clean-up and finishing",
      ],
      icon: <Hammer className="h-5 w-5" />,
      image:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
    },
    {
      id: "4",
      title: "Completion",
      description:
        "Final inspection and handover with complete documentation and warranty.",
      details: [
        "Final walkthrough",
        "Quality inspection",
        "Documentation handover",
        "Warranty activation",
      ],
      icon: <CheckCircle className="h-5 w-5" />,
      image:
        "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
    },
  ];

  const activeStepData = steps.find((step) => step.id === activeStep);

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_50%_200px,#dbeafe,transparent)]"></div>
      </div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold md:text-4xl mb-4 relative inline-block">
            Our Process
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-6">
            From initial consultation to final completion, we ensure a smooth
            and professional experience at every step.
          </p>
        </div>

        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-start">
          {/* Timeline Navigation */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={cn(
                  "w-full text-left p-6 rounded-xl transition-all duration-300 relative group",
                  activeStep === step.id
                    ? "bg-white dark:bg-slate-800 shadow-lg"
                    : "bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800"
                )}
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "absolute left-9 top-20 w-0.5 h-12 transition-colors",
                      parseInt(activeStep) > parseInt(step.id)
                        ? "bg-primary"
                        : "bg-border"
                    )}
                  />
                )}

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all relative z-10",
                      activeStep === step.id
                        ? "border-primary bg-primary text-white"
                        : parseInt(activeStep) > parseInt(step.id)
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-muted-foreground"
                    )}
                  >
                    {step.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={cn(
                        "font-semibold text-lg mb-1 transition-colors",
                        activeStep === step.id
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {step.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Active Step Details */}
          {activeStepData && (
            <div className="sticky top-8">
              <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={activeStepData.image}
                  alt={activeStepData.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">
                    {activeStepData.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {activeStepData.description}
                  </p>
                  <div className="space-y-3">
                    {activeStepData.details.map((detail, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <CheckCircle className="h-4 w-4" />
                        </div>
                        <span className="text-sm">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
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
              className="border-white text-black hover:bg-white hover:text-gray-900 group"
            >
              <Phone className="size-4 mr-2" />
              Schedule Consultation
              <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="ghost" 
              className="text-white hover:bg-white/100 hover:text-black"
            >
              View Portfolio
            </Button>
          </div>
        </motion.div>
      </div>
       
    </section>
  );
}
