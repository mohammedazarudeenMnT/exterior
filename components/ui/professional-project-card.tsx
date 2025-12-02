"use client";

import { motion } from "framer-motion";
import { FacadeComparison } from "@/components/ui/facade-comparison";
import { 
  MapPin, 
  Calendar, 
  Ruler, 
  Clock, 
  DollarSign, 
  Star,
  ArrowRight,
  Eye,
  TrendingUp
} from "lucide-react";

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    category: string;
    description: string;
    beforeImage: string;
    afterImage: string;
    location: string;
    completionDate: string;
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
  };
  index: number;
  onViewDetails: () => void;
}

export function ProfessionalProjectCard({ project, index, onViewDetails }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 ${
        project.featured ? 'ring-2 ring-primary/20' : ''
      }`}
    >
      {/* Project Image with Comparison */}
      <div className="relative aspect-[4/3]">
        <FacadeComparison
          beforeImage={project.beforeImage}
          afterImage={project.afterImage}
          beforeLabel="Before"
          afterLabel="After"
          className="h-full"
          showResetButton={false}
        />
        
        {/* Overlay Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-primary/90 backdrop-blur-sm text-primary-foreground rounded-full text-sm font-semibold">
                {project.category}
              </span>
              <div className="flex items-center gap-1 text-white/80 text-sm">
                <Calendar className="w-4 h-4" />
                {project.completionDate}
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-white/90 mb-4 line-clamp-2">{project.description}</p>
            
            {/* Quick Stats */}
            <div className="flex items-center gap-4 text-sm text-white/80 mb-4">
              <div className="flex items-center gap-1">
                <Ruler className="w-4 h-4" />
                {project.stats.area}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {project.stats.duration}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {project.location}
              </div>
            </div>

            <button
              onClick={onViewDetails}
              className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full font-semibold hover:bg-white/30 transition-all duration-300 inline-flex items-center gap-2 text-sm"
            >
              <Eye className="w-4 h-4" />
              View Details
            </button>
          </div>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </div>
        )}

        {/* Energy Savings Badge */}
        {project.stats.energySavings && (
          <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {project.stats.energySavings} Saved
          </div>
        )}
      </div>

      {/* Project Info */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
              {project.category}
            </span>
            <div className="flex items-center gap-1 text-slate-500 text-sm">
              <Calendar className="w-4 h-4" />
              {project.completionDate}
            </div>
          </div>
          {project.testimonial && (
            <div className="flex items-center gap-1">
              {[...Array(project.testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-lg font-bold text-slate-900">{project.stats.area}</div>
            <div className="text-xs text-slate-500">Area</div>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-lg font-bold text-slate-900">{project.stats.duration}</div>
            <div className="text-xs text-slate-500">Duration</div>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-lg font-bold text-slate-900">{project.stats.investment}</div>
            <div className="text-xs text-slate-500">Investment</div>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-slate-600 mb-6">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{project.location}</span>
        </div>

        {/* Testimonial Preview */}
        {project.testimonial && (
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-6">
            <blockquote className="text-slate-700 italic mb-3 line-clamp-2 text-sm">
              "{project.testimonial.quote}"
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                {project.testimonial.author.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">{project.testimonial.author}</div>
                <div className="text-slate-600 text-xs">{project.testimonial.position}</div>
              </div>
            </div>
          </div>
        )}

        {/* View Details Button */}
        <button
          onClick={onViewDetails}
          className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors duration-300 inline-flex items-center justify-center gap-2"
        >
          View Full Details
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}