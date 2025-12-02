"use client";

export default function AboutSection() {
  const teamMembers = [
    "https://i.pravatar.cc/150?img=12",
    "https://i.pravatar.cc/150?img=45",
    "https://i.pravatar.cc/150?img=33",
  ];

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#e0e7ff,transparent)]"></div>
      </div>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 lg:gap-16">
          {/* Image Section */}
          <div className="relative shadow-2xl shadow-primary/20 rounded-2xl overflow-hidden shrink-0">
            <img
              className="max-w-md w-full h-[400px] md:h-[500px] object-cover rounded-2xl"
              src="/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg"
              alt="ACP Cladding Project"
            />
            <div className="flex items-center gap-3 max-w-xs absolute bottom-8 left-8 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex -space-x-4 shrink-0">
                {teamMembers.map((avatar, index) => (
                  <img
                    key={index}
                    src={avatar}
                    alt={`Team member ${index + 1}`}
                    className="size-10 rounded-full border-[3px] border-white hover:-translate-y-1 transition"
                    style={{ zIndex: teamMembers.length - index }}
                  />
                ))}
                <div
                  className="flex items-center justify-center text-xs text-white size-10 rounded-full border-[3px] border-white bg-primary hover:-translate-y-1 transition"
                  style={{ zIndex: teamMembers.length + 1 }}
                >
                  15+
                </div>
              </div>
              <p className="text-sm font-medium text-slate-800">
                Expert team members
              </p>
            </div>
          </div>

          {/* Content Section */}
          <div className="text-sm text-slate-600 max-w-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              About Us
            </h2>
            <div className="w-24 h-[3px] rounded-full bg-gradient-to-r from-primary to-primary/30 mb-8"></div>

            <p className="mb-4 leading-relaxed">
              We are a dedicated team of professionals specializing in premium
              ACP (Aluminum Composite Panel) cladding solutions. With over 15
              years of experience, we transform building exteriors into stunning
              architectural masterpieces.
            </p>

            <p className="mb-4 leading-relaxed">
              Our expertise spans residential, commercial, and industrial
              projects. We pride ourselves on delivering exceptional quality,
              innovative designs, and timely project completion that exceeds our
              clients' expectations.
            </p>

            <p className="mb-8 leading-relaxed">
              From initial consultation to final installation, our team ensures
              every detail is perfect. We use only premium materials and
              cutting-edge techniques to create facades that are not only
              beautiful but also durable and sustainable.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-3xl font-bold text-primary mb-1">500+</p>
                <p className="text-sm text-slate-600">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">15+</p>
                <p className="text-sm text-slate-600">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">98%</p>
                <p className="text-sm text-slate-600">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary mb-1">12+</p>
                <p className="text-sm text-slate-600">Industry Awards</p>
              </div>
            </div>

            <a href="#contact">
              <button className="flex items-center gap-2 hover:-translate-y-0.5 transition bg-primary hover:bg-primary/90 py-3 px-8 rounded-full text-white font-medium shadow-lg">
                <span>Get Started</span>
                <svg
                  width="13"
                  height="12"
                  viewBox="0 0 13 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.53 6.53a.75.75 0 0 0 0-1.06L7.757.697a.75.75 0 1 0-1.06 1.06L10.939 6l-4.242 4.243a.75.75 0 0 0 1.06 1.06zM0 6v.75h12v-1.5H0z"
                    fill="#fff"
                  />
                </svg>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
