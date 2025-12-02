"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, ArrowRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  location: string;
  completionDate: string;
  materials: string[];
  stats: {
    area: string;
    duration: string;
    investment: string;
  };
}

export default function EnhancedPortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const projects: Project[] = [
    {
      id: 1,
      title: "Modern Office Complex Transformation",
      category: "Commercial",
      description: "Complete facade renovation using premium ACP cladding with contemporary design elements.",
      beforeImage: "/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg",
      afterImage: "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
      location: "Downtown Business District",
      completionDate: "2024",
      materials: ["ACP Cladding", "Steel Framework", "LED Lighting"],
      stats: {
        area: "15,000 sq ft",
        duration: "8 weeks",
        investment: "$450K"
      }
    },
    {
      id: 2,
      title: "Luxury Residential Tower",
      category: "Residential",
      description: "Sophisticated residential facade featuring mixed materials and modern architectural elements.",
      beforeImage: "/assets/images/hero/before/352345-BEFORE-copy.png-revised-1_107421980fb.jpg",
      afterImage: "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
      location: "Upscale Residential Area",
      completionDate: "2024",
      materials: ["Brick Veneer", "Wood Soffit", "Stone Accents"],
      stats: {
        area: "8,500 sq ft",
        duration: "6 weeks",
        investment: "$320K"
      }
    },
    {
      id: 3,
      title: "Contemporary Villa Makeover",
      category: "Residential",
      description: "Complete exterior transformation with desert-inspired color palette and modern materials.",
      beforeImage: "/assets/images/hero/before/398715-BEFORE-FRONT-2.jpg",
      afterImage: "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
      location: "Suburban Community",
      completionDate: "2024",
      materials: ["Stucco Finish", "Metal Panels", "Glass Features"],
      stats: {
        area: "4,200 sq ft",
        duration: "4 weeks",
        investment: "$180K"
      }
    },
    {
      id: 4,
      title: "Corporate Headquarters Renovation",
      category: "Commercial",
      description: "Professional corporate facade with clean lines and premium white finish materials.",
      beforeImage: "/assets/images/hero/before/435111-BEFORE-copy.jpg",
      afterImage: "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
      location: "Business Park",
      completionDate: "2024",
      materials: ["Pure White ACP", "Wood Tech Panels", "Foster Systems"],
      stats: {
        area: "22,000 sq ft",
        duration: "12 weeks",
        investment: "$680K"
      }
    }
  ];

  const categories = ["All", "Commercial", "Residential"];
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const handleSliderMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging && e.type !== 'mousemove') return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Our <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Portfolio</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Discover how we transform ordinary buildings into architectural masterpieces with our premium facade solutions
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-amber-500 text-white shadow-lg"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Before/After Comparison */}
                <div 
                  className="relative aspect-[4/3] overflow-hidden cursor-ew-resize"
                  onMouseMove={handleSliderMove}
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                  onTouchMove={handleSliderMove}
                  onTouchStart={() => setIsDragging(true)}
                  onTouchEnd={() => setIsDragging(false)}
                >
                  {/* After Image (Background) */}
                  <img
                    src={project.afterImage}
                    alt={`${project.title} - After`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  
                  {/* Before Image (Clipped) */}
                  <div
                    className="absolute inset-0 w-full h-full overflow-hidden"
                    style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                  >
                    <img
                      src={project.beforeImage}
                      alt={`${project.title} - Before`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Slider Handle */}
                  <div
                    className="absolute top-0 h-full w-1 bg-white/80 backdrop-blur-sm cursor-ew-resize"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                      <div className="flex">
                        <ChevronLeft className="w-3 h-3 text-slate-600" />
                        <ChevronRight className="w-3 h-3 text-slate-600" />
                      </div>
                    </div>
                  </div>

                  {/* Before/After Labels */}
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Before
                  </div>
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    After
                  </div>

                  {/* View Details Button */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="absolute bottom-4 right-4 bg-amber-500 text-white p-3 rounded-full shadow-lg hover:bg-amber-600 transition-colors duration-300 opacity-0 group-hover:opacity-100"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                    <span className="text-slate-500 text-sm">{project.completionDate}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-slate-900">{project.stats.area}</div>
                      <div className="text-xs text-slate-500">Area</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-900">{project.stats.duration}</div>
                      <div className="text-xs text-slate-500">Duration</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-900">{project.stats.investment}</div>
                      <div className="text-xs text-slate-500">Investment</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Building?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of satisfied clients who have elevated their properties with our premium facade solutions
          </p>
          <button className="bg-white text-amber-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition-colors duration-300 inline-flex items-center gap-2">
            Get Your Free Consultation
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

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
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">{selectedProject.title}</h3>
                    <p className="text-slate-600">{selectedProject.location}</p>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-slate-400 hover:text-slate-600 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <img
                      src={selectedProject.beforeImage}
                      alt="Before"
                      className="w-full rounded-lg mb-4"
                    />
                    <div className="text-center text-slate-600 font-semibold">Before</div>
                  </div>
                  <div>
                    <img
                      src={selectedProject.afterImage}
                      alt="After"
                      className="w-full rounded-lg mb-4"
                    />
                    <div className="text-center text-slate-600 font-semibold">After</div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-xl font-bold text-slate-900 mb-4">Project Details</h4>
                  <p className="text-slate-600 mb-6">{selectedProject.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-slate-900 mb-2">Materials Used</h5>
                      <ul className="space-y-1">
                        {selectedProject.materials.map((material, index) => (
                          <li key={index} className="text-slate-600">• {material}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 mb-2">Project Stats</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Total Area:</span>
                          <span className="font-semibold">{selectedProject.stats.area}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Duration:</span>
                          <span className="font-semibold">{selectedProject.stats.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Investment:</span>
                          <span className="font-semibold">{selectedProject.stats.investment}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}