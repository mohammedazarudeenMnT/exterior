"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Palette,
  Package,
  Wrench,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export type ProcessTimelineEntry = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description: string;
  items?: string[];
  image?: string;
  button?: {
    url: string;
    text: string;
  };
};

export interface ProcessTimelineProps {
  title?: string;
  description?: string;
  entries?: ProcessTimelineEntry[];
  className?: string;
}

export const defaultProcessEntries: ProcessTimelineEntry[] = [
  {
    icon: MessageCircle,
    title: "Initial Consultation",
    subtitle: "Duration: 1-2 days • Step 1",
    description:
      "We begin with a comprehensive consultation to understand your vision, requirements, and budget for the facade transformation project. Our experts conduct thorough site assessments and present material options.",
    items: [
      "Detailed site inspection and structural assessment",
      "Discussion of design preferences and architectural style",
      "Comprehensive budget planning and project timeline",
      "Premium ACP material options presentation",
      "Preliminary design concepts and 3D visualizations",
    ],
    image: "/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg",
    button: {
      url: "#contact",
      text: "Schedule Consultation",
    },
  },
  {
    icon: Palette,
    title: "Design & Planning",
    subtitle: "Duration: 3-5 days • Step 2",
    description:
      "Our expert designers create detailed architectural plans and stunning 3D visualizations, ensuring every aspect meets your expectations and complies with building requirements and local regulations.",
    items: [
      "Professional architectural drawings and detailed blueprints",
      "Photorealistic 3D renderings and design visualizations",
      "Complete material specifications and technical drawings",
      "Structural engineering review and load calculations",
      "Building permit applications and regulatory approvals",
    ],
    image:
      "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
  },
  {
    icon: Package,
    title: "Material Selection & Sourcing",
    subtitle: "Duration: 2-3 days • Step 3",
    description:
      "We source only premium ACP panels and complementary materials, ensuring superior quality, durability, and aesthetic appeal that perfectly matches your design vision and performance requirements.",
    items: [
      "Premium aluminum composite panel selection and testing",
      "Precise color matching and finish specification",
      "Rigorous quality assurance and material testing",
      "Trusted supplier coordination and logistics management",
      "Strategic material delivery scheduling and site preparation",
    ],
    image:
      "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    subtitle: "Duration: 1-3 weeks • Step 4",
    description:
      "Our skilled craftsmen execute the installation with precision and attention to detail, following industry best practices and strict safety standards throughout the entire construction process.",
    items: [
      "Complete site preparation and comprehensive safety setup",
      "Precision framework installation and structural mounting",
      "Expert ACP panel mounting with perfect alignment",
      "Professional weatherproofing and advanced sealing systems",
      "Continuous quality control inspections and progress monitoring",
    ],
    image: "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
  },
  {
    icon: CheckCircle,
    title: "Final Inspection & Handover",
    subtitle: "Duration: 1 day • Step 5",
    description:
      "We conduct thorough quality checks and comprehensive final inspections to ensure everything meets our exceptionally high standards and guarantees your complete satisfaction with the transformation.",
    items: [
      "Comprehensive multi-point quality inspection checklist",
      "Detailed client walkthrough and project approval process",
      "Professional final touch-ups and detail corrections",
      "Complete warranty documentation and service agreements",
      "Detailed maintenance guidelines and care instructions",
    ],
    image:
      "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
    button: {
      url: "#portfolio",
      text: "View Completed Projects",
    },
  },
];

export default function ProcessTimelineSection({
  title = "Our Proven Process",
  description = "From initial consultation to final handover, our systematic 5-step approach ensures your facade transformation project is completed on time, within budget, and exceeds your expectations every step of the way.",
  entries = defaultProcessEntries,
}: ProcessTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setItemRef = (el: HTMLDivElement | null, i: number) => {
    itemRefs.current[i] = el;
  };

  const setSentinelRef = (el: HTMLDivElement | null, i: number) => {
    sentinelRefs.current[i] = el;
  };

  useEffect(() => {
    if (!sentinelRefs.current.length) return;

    let frame = 0;
    const updateActiveByProximity = () => {
      frame = requestAnimationFrame(updateActiveByProximity);

      const centerY = window.innerHeight / 3;
      let bestIndex = 0;
      let bestDist = Infinity;

      sentinelRefs.current.forEach((node, i) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - centerY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIndex = i;
        }
      });

      if (bestIndex !== activeIndex) setActiveIndex(bestIndex);
    };

    frame = requestAnimationFrame(updateActiveByProximity);
    return () => cancelAnimationFrame(frame);
  }, [activeIndex]);

  useEffect(() => {
    setActiveIndex(0);
  }, []);

  return (
    <section className="w-full py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-primary" />
            </div>
            <span className="text-primary font-semibold tracking-wide uppercase text-sm">
              Our Process
            </span>
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl text-slate-900 leading-tight">
            {title}
          </h1>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl leading-relaxed max-w-3xl mx-auto">
            {description}
          </p>
        </div>

        <div className="w-full flex flex-col items-center">
          <div className="w-full max-w-6xl mx-auto space-y-20 md:space-y-32">
            {entries.map((entry, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={index}
                  className="relative flex flex-col gap-8 lg:flex-row lg:gap-20 w-full"
                  ref={(el) => setItemRef(el, index)}
                  aria-current={isActive ? "true" : "false"}
                >
                  {/* Sticky meta column */}
                  <div className="top-8 w-full lg:w-[420px] shrink-0 lg:sticky">
                    <div
                      className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                        isActive
                          ? "border-primary/30 bg-white shadow-2xl ring-1 ring-primary/10"
                          : "border-gray-200 bg-white/80"
                      }`}
                    >
                      {/* Header Section */}
                      <div className="p-6 border-b border-gray-100">
                        <div className="flex items-start gap-4">
                          <div
                            className={`p-3 rounded-xl transition-all duration-300 flex-shrink-0 ${
                              isActive
                                ? "bg-primary text-primary-foreground shadow-lg"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            <entry.icon className="h-6 w-6" />
                          </div>
                          <div className="flex flex-col min-w-0 flex-1">
                            <span
                              className={`text-lg font-bold transition-colors duration-200 mb-1 ${
                                isActive
                                  ? "text-foreground"
                                  : "text-foreground/70"
                              }`}
                            >
                              {entry.title}
                            </span>
                            <span className="text-sm text-muted-foreground font-medium">
                              {entry.subtitle}
                            </span>
                          </div>
                          <div
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                              isActive ? "bg-primary shadow-lg" : "bg-gray-300"
                            }`}
                          />
                        </div>
                      </div>

                      {/* What's Included Section */}
                      <div
                        className={`transition-all duration-500 ease-out ${
                          isActive
                            ? "max-h-[500px] opacity-100"
                            : "max-h-0 opacity-0"
                        } overflow-hidden`}
                      >
                        {entry.items && entry.items.length > 0 && (
                          <div className="p-6">
                            <div className="flex items-center gap-2 mb-4">
                              <CheckCircle className="h-5 w-5 text-primary" />
                              <h3 className="text-base font-bold text-foreground">
                                What's Included
                              </h3>
                            </div>
                            <ul className="space-y-3">
                              {entry.items.map((item, itemIndex) => (
                                <motion.li
                                  key={itemIndex}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={
                                    isActive
                                      ? { opacity: 1, x: 0 }
                                      : { opacity: 0, x: -10 }
                                  }
                                  transition={{ delay: itemIndex * 0.1 }}
                                  className="flex items-start gap-3 text-sm text-muted-foreground"
                                >
                                  <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                                  <span className="leading-relaxed">
                                    {item}
                                  </span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Action Button */}
                      <div
                        className={`transition-all duration-500 ease-out ${
                          isActive && entry.button
                            ? "max-h-20 opacity-100"
                            : "max-h-0 opacity-0"
                        } overflow-hidden`}
                      >
                        {entry.button && (
                          <div className="p-6 pt-0">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full border-primary/20 text-primary hover:bg-primary hover:text-white transition-all duration-200"
                              asChild
                            >
                              <a
                                href={entry.button.url}
                                className="flex items-center justify-center gap-2"
                              >
                                {entry.button.text}
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Invisible sentinel */}
                  <div
                    ref={(el) => setSentinelRef(el, index)}
                    aria-hidden
                    className="absolute -top-32 left-0 h-16 w-16 opacity-0"
                  />

                  {/* Content column */}
                  <article
                    className={
                      "flex flex-col rounded-3xl border transition-all duration-500 overflow-hidden " +
                      (isActive
                        ? "border-primary/30 bg-white shadow-2xl ring-1 ring-primary/10"
                        : "border-gray-200 bg-white/80 hover:shadow-lg")
                    }
                  >
                    {entry.image && (
                      <div className="relative overflow-hidden">
                        <img
                          src={entry.image}
                          alt={`${entry.title} visual`}
                          className="w-full h-80 md:h-96 object-cover object-center transition-transform duration-500 hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                        {/* Image Overlay Content */}
                        <div className="absolute bottom-6 left-6 right-6">
                          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                            <h3 className="text-lg font-bold text-slate-900 mb-1">
                              {entry.title}
                            </h3>
                            <p className="text-sm text-slate-600">
                              Professional ACP cladding transformation
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Description - Only show when active */}
                    <div
                      className={`transition-all duration-500 ease-out ${
                        isActive
                          ? "opacity-100 max-h-48 p-8"
                          : "opacity-0 max-h-0 p-0"
                      } overflow-hidden`}
                    >
                      <div>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                          {entry.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="w-full flex justify-center mt-24 px-4">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-2xl border border-slate-200 p-8 md:p-12 w-full max-w-4xl text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
              Ready to Transform Your Building?
            </h3>
            <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's discuss your project and create a customized timeline that
              works for your schedule and budget. Our expert team is ready to
              bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-primary text-white hover:bg-primary/90 transition-all duration-300 text-lg px-10 py-4 shadow-lg hover:shadow-xl w-full sm:w-auto"
                asChild
              >
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2"
                >
                  Start Your Project
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 text-lg px-10 py-4 w-full sm:w-auto"
                asChild
              >
                <a
                  href="#portfolio"
                  className="flex items-center justify-center gap-2"
                >
                  View Our Work
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
