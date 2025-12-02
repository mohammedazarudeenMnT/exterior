"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Star,
  TrendingUp,
  Building2,
  Home,
  ArrowUpRight,
  Quote,
  Award,
  Calendar,
  DollarSign,
} from "lucide-react";

interface SuccessStory {
  id: string;
  clientName: string;
  clientTitle: string;
  clientCompany: string;
  clientAvatar: string;
  projectType: "Commercial" | "Residential";
  projectTitle: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial: string;
  rating: number;
  beforeImage: string;
  afterImage: string;
  projectValue: string;
  completionDate: string;
  propertyValueIncrease: string;
  energySavings?: string;
  featured?: boolean;
}

export default function ClientSuccessStoriesSection() {
  const [selectedStory, setSelectedStory] = useState<SuccessStory | null>(null);
  const [activeFilter, setActiveFilter] = useState<
    "All" | "Commercial" | "Residential"
  >("All");

  const successStories: SuccessStory[] = [
    {
      id: "1",
      clientName: "Sarah Johnson",
      clientTitle: "Property Manager",
      clientCompany: "Downtown Business District",
      clientAvatar: "https://i.pravatar.cc/150?img=45",
      projectType: "Commercial",
      projectTitle: "Modern Office Complex Transformation",
      challenge:
        "Our 20-year-old office building was outdated and energy-inefficient, affecting tenant satisfaction and property value. We needed a complete facade renovation that would modernize the appearance while improving energy performance.",
      solution:
        "Complete facade renovation using premium ACP cladding with integrated LED lighting, smart building technologies, and energy-efficient insulation systems. The design incorporated contemporary architectural elements while maintaining structural integrity.",
      results: [
        "40% improvement in energy efficiency",
        "35% increase in property value",
        "95% tenant satisfaction rate",
        "Reduced maintenance costs by 60%",
        "LEED Gold certification achieved",
      ],
      testimonial:
        "The transformation exceeded our expectations. Our building is now a landmark in the district, and we've seen a significant increase in tenant inquiries. The energy savings alone will pay for the investment within 5 years.",
      rating: 5,
      beforeImage:
        "/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg",
      afterImage:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
      projectValue: "$450K",
      completionDate: "March 2024",
      propertyValueIncrease: "35%",
      energySavings: "40%",
      featured: true,
    },
    {
      id: "2",
      clientName: "Michael Chen",
      clientTitle: "Homeowner",
      clientCompany: "Luxury Residential",
      clientAvatar: "https://i.pravatar.cc/150?img=12",
      projectType: "Residential",
      projectTitle: "Luxury Residential Tower Upgrade",
      challenge:
        "Our residential building needed a modern update to compete with new developments in the area. The existing facade was dated and didn't reflect the premium nature of our units.",
      solution:
        "Sophisticated facade upgrade featuring mixed materials including limewash brick, wood soffit, and modern pavers. The design balanced traditional elements with contemporary functionality.",
      results: [
        "Enhanced curb appeal and marketability",
        "25% increase in property values",
        "Improved weather resistance",
        "Reduced maintenance requirements",
        "Higher tenant retention rates",
      ],
      testimonial:
        "Our home looks absolutely stunning. The attention to detail is remarkable, and the value increase has been substantial. We couldn't be happier with the transformation.",
      rating: 5,
      beforeImage:
        "/assets/images/hero/before/352345-BEFORE-copy.png-revised-1_107421980fb.jpg",
      afterImage:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
      projectValue: "$320K",
      completionDate: "January 2024",
      propertyValueIncrease: "25%",
    },
    {
      id: "3",
      clientName: "Lisa Rodriguez",
      clientTitle: "Homeowner",
      clientCompany: "Contemporary Villa",
      clientAvatar: "https://i.pravatar.cc/150?img=33",
      projectType: "Residential",
      projectTitle: "Contemporary Villa Makeover",
      challenge:
        "We wanted to transform our traditional villa into a contemporary masterpiece that would stand out in our neighborhood while maintaining harmony with the landscape.",
      solution:
        "Complete exterior transformation using a desert-inspired color palette with Desert Twilight stucco, metal panels, and natural stone accents. The design emphasized clean lines and natural materials.",
      results: [
        "Dramatic visual transformation",
        "25% increase in home value",
        "Enhanced outdoor living integration",
        "Improved structural integrity",
        "Award-winning architectural design",
      ],
      testimonial:
        "The transformation is beyond what we imagined. It's like living in a completely new home. The design perfectly captures our vision of modern desert living.",
      rating: 5,
      beforeImage: "/assets/images/hero/before/398715-BEFORE-FRONT-2.jpg",
      afterImage:
        "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
      projectValue: "$180K",
      completionDate: "February 2024",
      propertyValueIncrease: "25%",
    },
    {
      id: "4",
      clientName: "David Park",
      clientTitle: "CEO",
      clientCompany: "Tech Innovations Inc.",
      clientAvatar: "https://i.pravatar.cc/150?img=68",
      projectType: "Commercial",
      projectTitle: "Corporate Headquarters Renovation",
      challenge:
        "Our corporate headquarters needed to reflect our company's innovative spirit and commitment to sustainability. The existing facade was outdated and didn't represent our brand values.",
      solution:
        "Professional corporate facade with clean lines, premium white ACP panels, and architectural glass. The design incorporated sustainable materials and achieved LEED certification.",
      results: [
        "Enhanced corporate image and branding",
        "LEED Platinum certification achieved",
        "35% improvement in energy efficiency",
        "Increased employee satisfaction",
        "Attracted top talent and clients",
      ],
      testimonial:
        "Our new facade perfectly represents our company's values and vision for the future. It's become a source of pride for our employees and has significantly enhanced our corporate image.",
      rating: 5,
      beforeImage: "/assets/images/hero/before/435111-BEFORE-copy.jpg",
      afterImage:
        "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
      projectValue: "$680K",
      completionDate: "April 2024",
      propertyValueIncrease: "30%",
      energySavings: "35%",
    },
  ];

  const filteredStories =
    activeFilter === "All"
      ? successStories
      : successStories.filter((story) => story.projectType === activeFilter);

  const featuredStory = successStories.find((story) => story.featured);
  const regularStories = successStories.filter((story) => !story.featured);

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-secondary/3" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <span className="text-primary font-semibold tracking-wide uppercase text-sm">
              Success Stories
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Client <span className="text-primary">Transformations</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover how we've helped property owners transform their buildings,
            increase value, and achieve their architectural vision through
            expert ACP cladding solutions.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 rounded-2xl p-2 flex gap-2">
            {["All", "Commercial", "Residential"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter as any)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-primary text-white shadow-lg"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Story */}
        {featuredStory && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <Card className="overflow-hidden border-2 border-primary/20 shadow-2xl">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                        Featured Success
                      </span>
                      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm">
                        {featuredStory.projectType}
                      </span>
                    </div>

                    <h3 className="text-3xl font-bold text-slate-900 mb-4">
                      {featuredStory.projectTitle}
                    </h3>

                    <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                      {featuredStory.challenge}
                    </p>

                    {/* Results Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-green-50 rounded-xl p-4 text-center">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <span className="text-2xl font-bold text-green-600">
                            {featuredStory.propertyValueIncrease}
                          </span>
                        </div>
                        <p className="text-sm text-green-700">Value Increase</p>
                      </div>

                      {featuredStory.energySavings && (
                        <div className="bg-blue-50 rounded-xl p-4 text-center">
                          <div className="flex items-center justify-center gap-2 mb-2">
                            <Building2 className="w-5 h-5 text-blue-600" />
                            <span className="text-2xl font-bold text-blue-600">
                              {featuredStory.energySavings}
                            </span>
                          </div>
                          <p className="text-sm text-blue-700">
                            Energy Savings
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Client Testimonial */}
                  <div className="border-t pt-6">
                    <div className="flex items-start gap-4">
                      <Quote className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-lg italic text-slate-700 mb-4">
                          "{featuredStory.testimonial}"
                        </p>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={featuredStory.clientAvatar} />
                            <AvatarFallback>
                              {featuredStory.clientName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {featuredStory.clientName}
                            </p>
                            <p className="text-sm text-slate-600">
                              {featuredStory.clientTitle},{" "}
                              {featuredStory.clientCompany}
                            </p>
                          </div>
                          <div className="flex ml-auto">
                            {[...Array(featuredStory.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-5 h-5 fill-yellow-400 text-yellow-400"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Before/After Images */}
                <div className="relative">
                  <div className="grid grid-cols-2 h-full">
                    <div className="relative">
                      <img
                        src={featuredStory.beforeImage}
                        alt="Before transformation"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-4 left-4">
                        <span className="bg-black/80 text-white px-3 py-1 rounded-lg text-sm font-medium">
                          Before
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src={featuredStory.afterImage}
                        alt="After transformation"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-4 right-4">
                        <span className="bg-primary text-white px-3 py-1 rounded-lg text-sm font-medium">
                          After
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Regular Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {regularStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => setSelectedStory(story)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        story.projectType === "Commercial"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {story.projectType}
                    </span>
                    <div className="flex">
                      {[...Array(story.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                    {story.projectTitle}
                  </h3>
                </CardHeader>

                <CardContent>
                  <div className="relative mb-4 overflow-hidden rounded-lg">
                    <img
                      src={story.afterImage}
                      alt={story.projectTitle}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <p className="text-slate-600 mb-4 line-clamp-3">
                    {story.challenge}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">
                        +{story.propertyValueIncrease} Value
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <span className="text-sm text-slate-500">
                        {story.completionDate}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={story.clientAvatar} />
                      <AvatarFallback>
                        {story.clientName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 text-sm">
                        {story.clientName}
                      </p>
                      <p className="text-xs text-slate-600">
                        {story.clientTitle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Ready to Create Your Success Story?
            </h3>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Join our satisfied clients who have transformed their properties
              and increased their value with our expert ACP cladding solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-4" asChild>
                <a href="#contact" className="flex items-center gap-2">
                  Start Your Transformation
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-4"
                asChild
              >
                <a href="#portfolio" className="flex items-center gap-2">
                  View All Projects
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Story Detail Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedStory(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">
                      {selectedStory.projectTitle}
                    </h3>
                    <p className="text-slate-600">
                      {selectedStory.clientCompany}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedStory(null)}
                    className="text-slate-400 hover:text-slate-600 text-3xl font-light"
                  >
                    ×
                  </button>
                </div>

                {/* Before/After Images */}
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={selectedStory.beforeImage}
                      alt="Before"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-black/80 text-white px-3 py-2 rounded-lg font-medium">
                        Before
                      </span>
                    </div>
                  </div>
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={selectedStory.afterImage}
                      alt="After"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-primary text-white px-3 py-2 rounded-lg font-medium">
                        After
                      </span>
                    </div>
                  </div>
                </div>

                {/* Story Details */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">
                      The Challenge
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      {selectedStory.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">
                      Our Solution
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      {selectedStory.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">
                      Results Achieved
                    </h4>
                    <ul className="space-y-2">
                      {selectedStory.results.map((result, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-slate-600">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Client Testimonial */}
                  <div className="bg-slate-50 rounded-2xl p-6">
                    <div className="flex items-start gap-4">
                      <Quote className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-lg italic text-slate-700 mb-4">
                          "{selectedStory.testimonial}"
                        </p>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={selectedStory.clientAvatar} />
                            <AvatarFallback>
                              {selectedStory.clientName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {selectedStory.clientName}
                            </p>
                            <p className="text-sm text-slate-600">
                              {selectedStory.clientTitle},{" "}
                              {selectedStory.clientCompany}
                            </p>
                          </div>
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
