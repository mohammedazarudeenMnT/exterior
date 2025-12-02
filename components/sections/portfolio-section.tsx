export default function PortfolioSection() {
  const projects = [
    {
      title: "Modern Office Complex",
      category: "Commercial",
      image:
        "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
    },
    {
      title: "Residential Tower",
      category: "Residential",
      image:
        "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
    },
    {
      title: "Luxury Villa",
      category: "Residential",
      image: "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      image:
        "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
            Our Portfolio
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our recent projects showcasing stunning facade
            transformations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
