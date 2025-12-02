"use client";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Michael Chen",
      role: "Property Developer",
      stars: 5,
      avatar: "https://i.pravatar.cc/150?img=12",
      content:
        "The transformation of our building facade exceeded all expectations. Professional service from start to finish with exceptional attention to detail.",
    },
    {
      name: "Sarah Williams",
      role: "Architect",
      stars: 5,
      avatar: "https://i.pravatar.cc/150?img=45",
      content:
        "Outstanding quality and craftsmanship. The ACP cladding has completely modernized our commercial property and increased its value significantly.",
    },
    {
      name: "David Martinez",
      role: "Building Owner",
      stars: 5,
      avatar: "https://i.pravatar.cc/150?img=33",
      content:
        "Excellent work and timely delivery. Our building now stands out in the neighborhood. Highly recommend their expertise and professionalism.",
    },
    {
      name: "Jennifer Thompson",
      role: "Real Estate Manager",
      stars: 5,
      avatar: "https://i.pravatar.cc/150?img=47",
      content:
        "Exceptional work on our multi-unit residential project. The team was responsive, professional, and delivered beyond our expectations.",
    },
    {
      name: "Robert Anderson",
      role: "Commercial Developer",
      stars: 5,
      avatar: "https://i.pravatar.cc/150?img=68",
      content:
        "Professional team with excellent project management. The quality of materials and installation is top-notch. Would definitely work with them again.",
    },
    {
      name: "Lisa Rodriguez",
      role: "Homeowner",
      stars: 5,
      avatar: "https://i.pravatar.cc/150?img=32",
      content:
        "Amazing transformation of our home exterior. The team was courteous, clean, and the results are stunning. Best investment we've made.",
    },
  ];

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_20%_300px,#fef3c7,transparent)]"></div>
      </div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary"></div>
            <h2 className="text-3xl font-bold md:text-4xl">
              Client Testimonials
            </h2>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary"></div>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear what our satisfied clients have to say about our ACP cladding
            services and transformations
          </p>
        </div>

        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="bg-background ring-foreground/10 rounded-2xl border border-transparent p-6 ring-1 hover:ring-primary/20 transition-all duration-300"
              >
                <div
                  className="flex gap-1 mb-4"
                  aria-label={`${t.stars} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "size-4",
                        i < t.stars
                          ? "fill-primary stroke-primary"
                          : "fill-foreground/15 stroke-transparent"
                      )}
                    />
                  ))}
                </div>

                <p className="text-foreground mb-6 leading-relaxed">
                  {t.content}
                </p>

                <div className="flex items-center gap-2">
                  <Avatar className="ring-foreground/10 size-10 border border-transparent shadow ring-1">
                    <AvatarImage src={t.avatar} alt={t.name} />
                    <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-foreground text-sm font-medium">
                    {t.name}
                  </div>
                  <span
                    aria-hidden
                    className="bg-foreground/25 size-1 rounded-full"
                  />
                  <span className="text-muted-foreground text-sm">
                    {t.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
