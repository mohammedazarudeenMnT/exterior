"use client";

import { FacadeComparison } from "@/components/ui/facade-comparison";

export default function FacadeComparisonDemo() {
  const projects = [
    {
      title: "Modern Office Complex",
      beforeImage: "/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg",
      afterImage: "/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg",
    },
    {
      title: "Luxury Residential Tower",
      beforeImage: "/assets/images/hero/before/352345-BEFORE-copy.png-revised-1_107421980fb.jpg",
      afterImage: "/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg",
    },
    {
      title: "Contemporary Villa",
      beforeImage: "/assets/images/hero/before/398715-BEFORE-FRONT-2.jpg",
      afterImage: "/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png",
    },
    {
      title: "Corporate Headquarters",
      beforeImage: "/assets/images/hero/before/435111-BEFORE-copy.jpg",
      afterImage: "/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Facade <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Transformations</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See the dramatic before and after results of our premium facade solutions. Drag the slider to compare the transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
              <FacadeComparison
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                title={project.title}
                beforeLabel="Before"
                afterLabel="After"
                className="mb-6"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Building?</h2>
            <p className="text-xl mb-6 opacity-90">
              Experience the same dramatic transformation for your property
            </p>
            <button className="bg-white text-amber-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition-colors duration-300">
              Get Your Free Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}