"use client";

import { motion } from "framer-motion";
import { Star, Quote, Building2, Home, Factory } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Property Developer",
      company: "Kumar Constructions",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      quote: "The ACP cladding work exceeded our expectations. The attention to detail and quality of installation was outstanding. Our commercial complex now stands out beautifully in the skyline.",
      rating: 5,
      project: "Commercial Complex",
      icon: Building2
    },
    {
      name: "Priya Sharma",
      role: "Architect",
      company: "Design Studio Mumbai",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      quote: "Working with this team was a pleasure. They understood our design vision perfectly and executed it flawlessly. The color matching and finish quality is exceptional.",
      rating: 5,
      project: "Residential Tower",
      icon: Home
    },
    {
      name: "Amit Patel",
      role: "Factory Owner",
      company: "Patel Industries",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      quote: "The industrial cladding project was completed on time and within budget. The durability and weather resistance of the materials is impressive. Highly recommended!",
      rating: 5,
      project: "Industrial Facility",
      icon: Factory
    },
    {
      name: "Sunita Reddy",
      role: "Interior Designer",
      company: "Reddy Interiors",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      quote: "The facade transformation was remarkable. The building went from ordinary to extraordinary. The team's expertise in material selection and installation is top-notch.",
      rating: 5,
      project: "Office Building",
      icon: Building2
    },
    {
      name: "Vikram Singh",
      role: "Construction Manager",
      company: "Singh Builders",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      quote: "Professional service from start to finish. The technical consultation was invaluable, and the installation team was skilled and efficient. Great value for money.",
      rating: 5,
      project: "Mixed-Use Development",
      icon: Building2
    },
    {
      name: "Meera Joshi",
      role: "Project Manager",
      company: "Urban Spaces",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      quote: "The maintenance support has been excellent. Two years later, our facade still looks brand new. The quality of materials and workmanship is evident in the lasting results.",
      rating: 5,
      project: "Shopping Mall",
      icon: Building2
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "15+", label: "Years Experience" },
    { number: "50+", label: "Cities Served" },
    { number: "98%", label: "Client Satisfaction" }
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-12"
        >
          <div className="inline-block">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Client Testimonials
            </span>
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
            What Our Clients Say
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
            Real stories from satisfied clients who have transformed their buildings with our ACP cladding solutions.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4 rounded-lg bg-gradient-to-br from-slate-50 to-white border border-slate-200">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                <Quote className="w-full h-full text-primary" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-700 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="font-semibold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-600">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-slate-500">
                    {testimonial.company}
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <testimonial.icon className="w-5 h-5 text-primary" />
                  <span className="text-xs text-slate-500 text-center">
                    {testimonial.project}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-blue-50 border border-primary/10"
        >
          <h3 className="text-2xl font-semibold text-slate-900 mb-4">
            Ready to Join Our Satisfied Clients?
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Experience the same quality and professionalism that has made our clients happy. 
            Get your free consultation today and transform your building's exterior.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary/90 hover:shadow-lg">
              Get Free Consultation
              <Building2 className="w-4 h-4" />
            </button>
            <button className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-all hover:bg-slate-50">
              View Our Portfolio
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}