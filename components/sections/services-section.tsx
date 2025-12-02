import { Paintbrush, Building2, Ruler, Shield } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Paintbrush,
      title: "ACP Cladding",
      description:
        "Premium aluminum composite panel cladding solutions for modern buildings with superior durability.",
    },
    {
      icon: Building2,
      title: "Facade Design",
      description:
        "Custom facade design services that transform your building's exterior into architectural statements.",
    },
    {
      icon: Ruler,
      title: "Consultation",
      description:
        "Expert consultation to help you choose the perfect materials, colors, and designs for your project.",
    },
    {
      icon: Shield,
      title: "Installation",
      description:
        "Professional installation services ensuring quality workmanship and long-lasting results.",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-12 md:py-20 bg-white overflow-hidden"
    >
      {/* Simple Subtle Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(148, 163, 184, 0.05) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center md:space-y-12">
          <div className="inline-block">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Services
            </span>
          </div>
          <h2 className="text-balance text-4xl font-medium lg:text-5xl text-slate-900">
            Expert facade solutions for modern buildings
          </h2>
          <p className="text-slate-600">
            Comprehensive services from design to installation, helping property
            owners and developers transform their building exteriors with
            premium materials and expert craftsmanship.
          </p>
        </div>
        <div className="relative mx-auto grid max-w-2xl lg:max-w-4xl divide-x divide-y border border-slate-200 *:p-12 sm:grid-cols-2 lg:grid-cols-2">
          {services.map((service, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center gap-2">
                <service.icon className="size-5 text-slate-900" />
                <h3 className="text-base font-semibold text-slate-900">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
