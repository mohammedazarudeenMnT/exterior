import { Compare } from "@/components/ui/compare";

interface CompareSlideProps {
  title: string;
  subtitle: string;
  firstImage: string;
  secondImage: string;
}

export function CompareSlide({
  title,
  subtitle,
  firstImage,
  secondImage,
}: CompareSlideProps) {
  return (
    <div className="w-full h-full relative">
      {/* Centered Title and Buttons */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-center px-4 w-full max-w-4xl">
        <h1 className="text-white text-center font-bold text-4xl md:text-6xl lg:text-7xl mb-8 drop-shadow-2xl leading-tight pointer-events-none">
          {title}
        </h1>

        {/* Buttons Container */}
        <div className="flex flex-row gap-4 justify-center items-center pointer-events-auto">
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 font-bold text-xs md:text-sm hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest whitespace-nowrap">
            + SEE HOW IT WORKS
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 font-bold text-xs md:text-sm hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest whitespace-nowrap">
            + GET STARTED
          </button>
        </div>
      </div>

      <Compare
        firstImage={firstImage}
        secondImage={secondImage}
        firstImageClassName="object-cover object-left-top w-full h-full"
        secondImageClassname="object-cover object-left-top w-full h-full"
        className="w-full h-full"
        slideMode="hover"
      />

      {/* Before/After Labels */}
      <div className="absolute bottom-8 left-8 z-50">
        <div className="bg-amber-100 text-black px-6 py-3 rounded font-semibold text-base md:text-lg shadow-md">
          Before
        </div>
      </div>
      <div className="absolute bottom-8 right-8 z-50">
        <div className="bg-amber-100 text-black px-6 py-3 rounded font-semibold text-base md:text-lg shadow-md">
          Virtual After
        </div>
      </div>
    </div>
  );
}
