"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronRight, Linkedin, Mail, Phone } from "lucide-react";

export default function TeamSection() {
  const leadership = [
    {
      name: "Michael Chen",
      role: "CEO & Founder",
      avatar: "https://i.pravatar.cc/150?img=12",
      bio: "15+ years in construction and architectural solutions. Visionary leader driving innovation in ACP cladding industry.",
      contact: { email: "michael@company.com", linkedin: "#", phone: "+1-555-0101" }
    },
    {
      name: "Sarah Johnson",
      role: "Head of Operations",
      avatar: "https://i.pravatar.cc/150?img=45",
      bio: "Expert in project management and quality assurance. Ensures every project meets our high standards.",
      contact: { email: "sarah@company.com", linkedin: "#", phone: "+1-555-0102" }
    },
    {
      name: "David Rodriguez",
      role: "Lead Designer",
      avatar: "https://i.pravatar.cc/150?img=33",
      bio: "Creative architect specializing in modern facade designs. Transforms visions into stunning realities.",
      contact: { email: "david@company.com", linkedin: "#", phone: "+1-555-0103" }
    },
    {
      name: "Emily Watson",
      role: "Technical Director",
      avatar: "https://i.pravatar.cc/150?img=25",
      bio: "Engineering expert with deep knowledge of ACP materials and installation techniques.",
      contact: { email: "emily@company.com", linkedin: "#", phone: "+1-555-0104" }
    }
  ];

  const departments = [
    {
      title: "Design & Engineering",
      count: 8,
      description: "Creative minds and technical experts working together to design innovative cladding solutions."
    },
    {
      title: "Project Management",
      count: 6,
      description: "Experienced managers ensuring projects are delivered on time and within budget."
    },
    {
      title: "Installation Team",
      count: 12,
      description: "Skilled craftsmen with years of experience in precision ACP panel installation."
    },
    {
      title: "Quality Assurance",
      count: 4,
      description: "Dedicated professionals maintaining our high standards throughout every project phase."
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Our talented professionals bring diverse expertise and passion to every project. 
            Together, we collaborate to deliver exceptional results and innovative ACP cladding 
            solutions for our clients.
          </p>
        </motion.div>

        {/* Leadership Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Leadership Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-center">
                  <Avatar className="w-20 h-20 mx-auto mb-4 ring-2 ring-primary/10 group-hover:ring-primary/30 transition-all">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback className="text-lg font-semibold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h4>
                  <p className="text-primary font-medium text-sm mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  
                  {/* Contact Icons */}
                  <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Departments Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Our Departments</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-xl p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg font-semibold text-gray-900">
                    {dept.title}
                  </h4>
                  <span className="bg-primary text-primary-foreground text-sm font-medium px-3 py-1 rounded-full">
                    {dept.count} members
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {dept.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Stats & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-primary rounded-xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">
            Join Our Growing Team
          </h3>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for excellence 
            in ACP cladding solutions. Be part of a team that's shaping the future of architecture.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold">30+</div>
              <div className="text-sm text-primary-foreground/80">Team Members</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-primary-foreground/20"></div>
            <div className="text-center">
              <div className="text-3xl font-bold">5+</div>
              <div className="text-sm text-primary-foreground/80">Departments</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-primary-foreground/20"></div>
            <div className="text-center">
              <div className="text-3xl font-bold">95%</div>
              <div className="text-sm text-primary-foreground/80">Employee Satisfaction</div>
            </div>
          </div>

          <Button
            variant="outline"
            size="lg"
            className="border-white text-primary bg-white hover:bg-white/90 gap-2 group"
          >
            <span>View Open Positions</span>
            <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}