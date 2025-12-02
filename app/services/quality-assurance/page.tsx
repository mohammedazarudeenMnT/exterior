import { Shield, FileCheck, Award, Target } from "lucide-react";

export default function QualityAssurancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Shield className="h-4 w-4" />
            Quality Assurance
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Quality Control & Testing
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Comprehensive quality assurance processes to ensure your facade
            meets the highest standards.
          </p>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <FileCheck className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Material Testing
              </h3>
              <p className="text-gray-600">
                Rigorous testing of all materials before installation to ensure
                quality and durability.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <Target className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Precision Installation
              </h3>
              <p className="text-gray-600">
                Detailed quality checks at every stage of the installation
                process.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <Award className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Certification
              </h3>
              <p className="text-gray-600">
                All work meets industry standards and building code
                requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Quality Process
          </h2>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Pre-Installation Inspection
                </h3>
                <p className="text-gray-600">
                  Thorough assessment of materials and site conditions before
                  work begins.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Installation Monitoring
                </h3>
                <p className="text-gray-600">
                  Continuous quality checks during the installation process.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Final Inspection
                </h3>
                <p className="text-gray-600">
                  Comprehensive final inspection and quality certification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Quality You Can Trust</h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the difference that rigorous quality control makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Learn More
            </a>
            <a
              href="/portfolio"
              className="px-8 py-3 border border-white/20 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
