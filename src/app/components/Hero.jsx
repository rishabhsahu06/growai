import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

function Hero() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white flex items-center justify-center container">
      <div className="mx-auto text-center mt-8">
        {/* Lightning bolt icon */}
        <div className="flex justify-center mb-8">
          <div className="bg-orange-100 p-3 rounded-full">
            <Zap className="w-8 h-8 text-orange-500 fill-current" />
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          <span className="text-orange-500">Unlock</span> Your Creative
          Potential
        </h1>

        {/* Subheading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-800 mb-4">
          with our AI Online Design and Development Courses.
        </h2>

        {/* Tagline */}
        <p className="text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Learn from Industry Experts and Enhance Your Skills.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Explore Courses
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 bg-transparent"
          >
            View Pricing
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
