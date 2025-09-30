import Image from "next/image";

type HeroSectionProps = {
  title: string;
  description: string;
  image: string;
};

export const HeroSection = ( heroSection : HeroSectionProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 mt-28  px-4 items-center">
      <div className="rounded-lg h-auto shadow-lg overflow-hidden">
        <Image src={heroSection.image} alt="hero section" width={500} height={500} className="w-full" />
      </div>

      <div className="bg-[#c99f72]/30 md:py-6 lg:py-16 p-4 md:pl-20 border-t-4 pt-20 md:border-t-0 -mt-20 mx-10 md:mx-0 md:mt-0 md:border-l-4 border-[#F2CF05] z-10 md:-ml-12">
        <h1 className="text-3xl md:text-6xl font-bold mb-6 text-black">{heroSection.title}</h1>
        <p className="text-lg md:text-xl text-gray-600">{heroSection.description}</p>
      </div>
    </div>
  );
}