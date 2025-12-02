"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import React from "react";
import Image from "next/image";
import { Compare } from "@/components/ui/compare";

import { Eye } from "lucide-react";
import ProcessTimelineSection from "@/components/sections/process-timeline-section";
import ClientSuccessStoriesSection from "@/components/sections/client-success-stories-section";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  beforeImage: string;
  afterImage: string;
  location: string;
  completionDate: string;
  materials: string[];
  challenges: string[];
  results: string[];
  stats: {
    area: string;
    duration: string;
    investment: string;
    energySavings?: string;
  };
  testimonial?: {
    quote: string;
    author: string;
    position: string;
    rating: number;
  };
  featured?: boolean;
}

// HeroParallax Component
export const HeroParallax = ({
  products,
  onProductClick,
}: {
  products: {
    id: string;
    title: string;
    link: string;
    thumbnail: string;
  }[];
  onProductClick?: (productTitle: string) => void;
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-400, 0]),
    springConfig
  );
  return (
    <div
      ref={ref}
      className="h-[200vh] py-14 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.id}
              onProductClick={onProductClick}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-20 space-x-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.id}
              onProductClick={onProductClick}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.id}
              onProductClick={onProductClick}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  return (
    <div className="w-full relative mx-auto py-10 md:py-20 px-4 md:px-8 left-0 top-0">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Eye className="w-8 h-8 text-primary" />
          <span className="text-primary font-semibold tracking-wide uppercase">
            Our Portfolio
          </span>
        </div>
        <h1 className="text-2xl md:text-7xl font-bold text-foreground mb-6">
          Transformation <br />
          <span className="text-primary">Gallery</span>
        </h1>
        <p className="max-w-3xl mx-auto text-base md:text-xl text-muted-foreground leading-relaxed">
          Explore our stunning collection of facade transformations. Each
          project showcases our expertise in premium ACP cladding, modern
          architectural design, and building renovations that elevate property
          value and aesthetic appeal.
        </p>
      </div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
  onProductClick,
}: {
  product: {
    id: string;
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
  onProductClick?: (productTitle: string) => void;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      key={product.id}
      className="group/product h-96 w-[30rem] relative flex-shrink-0 cursor-pointer"
      onClick={() => onProductClick?.(product.title)}
    >
      <div className="block group-hover/product:shadow-2xl">
        <Image
          src={product.thumbnail}
          height="600"
          width="600"
          className="object-cover object-left-top absolute h-full w-full inset-0 rounded-lg"
          alt={product.title}
        />
      </div>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none rounded-lg"></div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/product:opacity-100 transition-opacity duration-300">
        <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-3 text-white font-semibold flex items-center gap-2">
          <Eye className="w-5 h-5" />
          View Details
        </div>
      </div>
      <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white font-semibold">
        {product.title}
      </h2>
    </motion.div>
  );
};

export default function PortfolioPageRedesigned() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Modern Office Complex Transformation",
      category: "Commercial",
      description:
        "Complete facade renovation using premium ACP cladding with contemporary design elements and energy-efficient solutions.",
      longDescription:
        "This ambitious project involved the complete transformation of a dated office complex into a modern architectural landmark. Our team implemented cutting-edge ACP cladding systems with integrated LED lighting and smart building technologies.",
      beforeImage:
        "/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg",
      afterImage:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
      location: "Downtown Business District",
      completionDate: "March 2024",
      materials: [
        "Premium ACP Cladding",
        "Steel Framework",
        "LED Integration",
        "Smart Glass Panels",
      ],
      challenges: [
        "Working around occupied office spaces",
        "Integrating modern systems with existing structure",
        "Meeting strict downtown building codes",
      ],
      results: [
        "40% improvement in energy efficiency",
        "Increased property value by 35%",
        "Enhanced tenant satisfaction scores",
      ],
      stats: {
        area: "15,000 sq ft",
        duration: "8 weeks",
        investment: "$450K",
        energySavings: "40%",
      },
      testimonial: {
        quote:
          "The transformation exceeded our expectations. Our building is now a landmark in the district.",
        author: "Sarah Johnson",
        position: "Property Manager",
        rating: 5,
      },
      featured: true,
    },
    {
      id: 2,
      title: "Luxury Residential Tower",
      category: "Residential",
      description:
        "Sophisticated residential facade featuring mixed materials and modern architectural elements for upscale living.",
      longDescription:
        "A comprehensive residential facade upgrade that combines traditional materials with contemporary design principles. The project focused on creating a warm, inviting exterior while maintaining modern functionality.",
      beforeImage:
        "/assets/images/hero/before/352345-BEFORE-copy.png-revised-1_107421980fb.jpg",
      afterImage:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
      location: "Upscale Residential Area",
      completionDate: "January 2024",
      materials: [
        "Limewash Brick",
        "Wood Soffit",
        "Stone Accents",
        "Modern Pavers",
      ],
      challenges: [
        "Coordinating with multiple homeowners",
        "Preserving neighborhood aesthetic",
        "Weather-related delays",
      ],
      results: [
        "Enhanced curb appeal and property values",
        "Improved weather resistance",
        "Reduced maintenance requirements",
      ],
      stats: {
        area: "8,500 sq ft",
        duration: "6 weeks",
        investment: "$320K",
      },
      testimonial: {
        quote:
          "Our home looks absolutely stunning. The attention to detail is remarkable.",
        author: "Michael Chen",
        position: "Homeowner",
        rating: 5,
      },
    },
    {
      id: 3,
      title: "Contemporary Villa Makeover",
      category: "Residential",
      description:
        "Complete exterior transformation with desert-inspired color palette and modern materials for a stunning contemporary look.",
      longDescription:
        "This project transformed a traditional villa into a contemporary masterpiece using a carefully curated desert-inspired palette. The design emphasizes clean lines and natural materials.",
      beforeImage: "/assets/images/hero/before/398715-BEFORE-FRONT-2.jpg",
      afterImage:
        "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
      location: "Suburban Community",
      completionDate: "February 2024",
      materials: [
        "Desert Twilight Stucco",
        "Metal Panels",
        "Glass Features",
        "Natural Stone",
      ],
      challenges: [
        "Matching existing architectural elements",
        "Color coordination with landscape",
        "Structural modifications required",
      ],
      results: [
        "Dramatic visual transformation",
        "Increased home value by 25%",
        "Enhanced outdoor living integration",
      ],
      stats: {
        area: "4,200 sq ft",
        duration: "4 weeks",
        investment: "$180K",
      },
      testimonial: {
        quote:
          "The transformation is beyond what we imagined. It's like living in a completely new home.",
        author: "Lisa Rodriguez",
        position: "Homeowner",
        rating: 5,
      },
    },
    {
      id: 4,
      title: "Corporate Headquarters Renovation",
      category: "Commercial",
      description:
        "Professional corporate facade with clean lines and premium white finish materials for a prestigious business image.",
      longDescription:
        "A prestigious corporate headquarters renovation that establishes a strong brand presence through architectural excellence. The design emphasizes professionalism and innovation.",
      beforeImage: "/assets/images/hero/before/435111-BEFORE-copy.jpg",
      afterImage:
        "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
      location: "Business Park",
      completionDate: "April 2024",
      materials: [
        "Pure White ACP",
        "Wood Tech Panels",
        "Foster Systems",
        "Architectural Glass",
      ],
      challenges: [
        "Maintaining business operations during construction",
        "Achieving perfect white finish consistency",
        "Complex geometric design requirements",
      ],
      results: [
        "Enhanced corporate image and branding",
        "Improved employee satisfaction",
        "LEED certification achieved",
      ],
      stats: {
        area: "22,000 sq ft",
        duration: "12 weeks",
        investment: "$680K",
        energySavings: "35%",
      },
      testimonial: {
        quote:
          "Our new facade perfectly represents our company's values and vision for the future.",
        author: "David Park",
        position: "CEO",
        rating: 5,
      },
    },
  ];

  // Portfolio products for HeroParallax - with unique titles and IDs
  const portfolioProducts = [
    {
      id: "project-1-1",
      title: "Modern Office Complex Transformation",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
    },
    {
      id: "project-2-1",
      title: "Luxury Residential Tower",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
    },
    {
      id: "project-3-1",
      title: "Contemporary Villa Makeover",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
    },
    {
      id: "project-4-1",
      title: "Corporate Headquarters Renovation",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
    },
    {
      id: "project-1-2",
      title: "Downtown Office Transformation",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
    },
    {
      id: "project-2-2",
      title: "Upscale Residential Complex",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
    },
    {
      id: "project-3-2",
      title: "Desert Villa Renovation",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
    },
    {
      id: "project-4-2",
      title: "Business Park Headquarters",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
    },
    {
      id: "project-1-3",
      title: "Commercial Building Upgrade",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
    },
    {
      id: "project-2-3",
      title: "Premium Residential Tower",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
    },
    {
      id: "project-3-3",
      title: "Modern Villa Design",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
    },
    {
      id: "project-4-3",
      title: "Executive Office Complex",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
    },
    {
      id: "project-1-4",
      title: "Urban Office Renovation",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
    },
    {
      id: "project-2-4",
      title: "Elegant Residential Facade",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
    },
    {
      id: "project-3-4",
      title: "Contemporary Home Makeover",
      link: "#",
      thumbnail:
        "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
    },
  ];

  // Function to handle product clicks from HeroParallax
  const handleProductClick = (productTitle: string) => {
    // Map different product titles to the correct project data
    let matchingProject = null;

    // Check for exact match first
    matchingProject = projects.find(
      (project) => project.title === productTitle
    );

    // If no exact match, map similar titles to projects
    if (!matchingProject) {
      if (
        productTitle.includes("Office") ||
        productTitle.includes("Commercial") ||
        productTitle.includes("Business") ||
        productTitle.includes("Downtown") ||
        productTitle.includes("Urban") ||
        productTitle.includes("Executive")
      ) {
        matchingProject = projects.find(
          (project) => project.title === "Modern Office Complex Transformation"
        );
      } else if (
        productTitle.includes("Residential") ||
        productTitle.includes("Tower") ||
        productTitle.includes("Complex") ||
        productTitle.includes("Upscale") ||
        productTitle.includes("Premium") ||
        productTitle.includes("Elegant")
      ) {
        matchingProject = projects.find(
          (project) => project.title === "Luxury Residential Tower"
        );
      } else if (
        productTitle.includes("Villa") ||
        productTitle.includes("Desert") ||
        productTitle.includes("Home") ||
        productTitle.includes("Contemporary")
      ) {
        matchingProject = projects.find(
          (project) => project.title === "Contemporary Villa Makeover"
        );
      } else if (
        productTitle.includes("Headquarters") ||
        productTitle.includes("Corporate")
      ) {
        matchingProject = projects.find(
          (project) => project.title === "Corporate Headquarters Renovation"
        );
      }
    }

    if (matchingProject) {
      setSelectedProject(matchingProject);
    }
  };

  return (
    <div className="min-h-screen bg-white ">
      {/* Hero Parallax Section */}
      <HeroParallax
        products={portfolioProducts}
        onProductClick={handleProductClick}
      />

      {/* Process Timeline Section */}
      <ProcessTimelineSection />

      {/* Client Success Stories Section */}
      <ClientSuccessStoriesSection />

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-4xl font-bold text-slate-900 mb-2">
                      {selectedProject.title}
                    </h3>
                    <p className="text-slate-600 text-lg">
                      {selectedProject.location}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-slate-400 hover:text-slate-600 text-3xl font-light"
                  >
                    ×
                  </button>
                </div>

                {/* Interactive Before/After Comparison */}
                <div className="mb-8">
                  <h4 className="text-2xl font-bold text-slate-900 mb-6 text-center">
                    Before & After Transformation
                  </h4>
                  <div className="relative w-full h-[500px] rounded-xl overflow-hidden shadow-2xl">
                    <Compare
                      firstImage={selectedProject.beforeImage}
                      secondImage={selectedProject.afterImage}
                      firstImageClassName="object-cover object-left-top w-full h-full"
                      secondImageClassname="object-cover object-left-top w-full h-full"
                      className="w-full h-full"
                      slideMode="hover"
                      showHandlebar={true}
                      initialSliderPercentage={50}
                    />

                    {/* Before/After Labels */}
                    <div className="absolute bottom-6 left-6 z-50">
                      <div className="bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-lg">
                        Before
                      </div>
                    </div>
                    <div className="absolute bottom-6 right-6 z-50">
                      <div className="bg-primary/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-lg">
                        After
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-4">
                      Materials Used
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.materials.map((material, index) => (
                        <li
                          key={index}
                          className="text-slate-600 flex items-center gap-2"
                        >
                          <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                          {material}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-4">
                      Challenges
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.challenges.map((challenge, index) => (
                        <li
                          key={index}
                          className="text-slate-600 flex items-center gap-2"
                        >
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-4">
                      Results
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.results.map((result, index) => (
                        <li
                          key={index}
                          className="text-slate-600 flex items-center gap-2"
                        >
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
