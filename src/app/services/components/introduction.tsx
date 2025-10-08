// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Eye, Flag, Gem } from "lucide-react";
// import Image from "next/image";
// import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from "@/components/ui/carousel";

// export const Introduction = () => {
//   const engagements = [
//     {
//       title: "Qualité",
//       image: "https://images.unsplash.com/photo-1551043047-1d2adf00f3fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D",
//     },
//     {
//       title: "Durabilité",
//       image:"https://images.unsplash.com/photo-1599600540907-62e9b06e6597?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D",
//     },
//     {
//       title: "Innovation",
//       image: "https://images.unsplash.com/photo-1532644440111-bc94f97955c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D",
//     },
//     {
//       title: "Harmonie",
//       image: "https://images.unsplash.com/photo-1667400104789-f50a4cb393cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D",
//     },
//   ]
//   return (
//     <div className="bg-[#c99f72]/15  py-12 px-4 mt-16 flex flex-col justify-center items-center">
//         <Carousel className="w-full max-w-48 mb-16">
//         <CarouselContent>
//           {engagements.map((engagement, index) => (
//             <CarouselItem key={index} className="flex flex-col items-center basis-1/3">
//               <div className="overflow-hidden rounded-full w-12 h-12 flex items-center justify-center border-1 border-gray-50 shadow-lg mb-2">
//                 <Image
//                   src={engagement.image}
//                   alt={engagement.title}
//                   width={40}
//                   height={40}
//                   className="object-cover w-full h-full"
//                 />
//               </div>
//               <span className="mt-2 text-sm font-semibold text-[#C99F72]">{engagement.title}</span>
//             </CarouselItem>
//           ))}
//         </CarouselContent>
//         <CarouselPrevious />
//         <CarouselNext />
//       </Carousel>
//       <h1 className="pb-6 font-black text-2xl">Nos engagements</h1>
//       <p className="text-xl text-center">
//         Chez <span className="text-[#F2CF05] font-semibold">Holding</span>, nous
//         mettons notre savoir-faire au service de vos projets pour créer des
//         espaces à la fois esthétiques, durables et harmonieux.
//       </p>
//     </div>
//   );
// };


'use client';
import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

export const Introduction = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      align: 'center',
    },
    [Autoplay({ delay: 3500, stopOnInteraction: false })]
  );
  
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const engagements = [
    {
      image: "https://images.unsplash.com/photo-1551043047-1d2adf00f3fa?w=400&h=400&fit=crop",
      
    },
    {
      image: "https://images.unsplash.com/photo-1599600540907-62e9b06e6597?w=400&h=400&fit=crop",
    },
    {
      image: "https://images.unsplash.com/photo-1532644440111-bc94f97955c1?w=400&h=400&fit=crop",
    },
    {
      image: "https://images.unsplash.com/photo-1667400104789-f50a4cb393cf?w=400&h=400&fit=crop",
    },
  ];

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = React.useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  return (
    <div className="bg-[#c99f72]/15 py-16 px-4 mt-16 flex flex-col justify-center items-center">
      
      {/* Carousel décoratif */}
      <div className="w-full max-w-xs mb-12">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {engagements.map((engagement, index) => (
              <div 
                key={index} 
                className="flex-[0_0_100%] min-w-0 flex justify-center px-2"
              >
                <div className="relative">
                  {/* Image principale avec animation subtile */}
                  <div className="overflow-hidden rounded-full w-18 h-18 border-2 border-white/50 shadow-lg transition-transform duration-700 hover:scale-105">
                    <Image
                      src={engagement.image}
                      alt={`Slide ${index + 1}`}
                      width={96}
                      height={96}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  
                  {/* Image en dessous - effet de profondeur */}
                  {engagements[(index + 1) % engagements.length] && (
                    <div 
                      className="absolute left-1/2 -translate-x-1/2 overflow-hidden rounded-full w-16 h-16 border-2 border-white/60 shadow-md opacity-40 transition-opacity duration-700"
                      style={{ top: '58px' }}
                    >
                      <Image
                        src={engagements[(index + 1) % engagements.length].image}
                        alt={`Slide ${(index + 1) % engagements.length + 1}`}
                        width={64}
                        height={64}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                  {/* <span>{engagements[(index + 1) % engagements.length]?.title}</span> */}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots - plus discrets */}
        <div className="flex justify-center gap-2 mt-10">
          {engagements.map((_, index) => (
            <button
              key={index}
              className={`h-1.5 rounded-full transition-all duration-500 ease-in-out ${
                index === selectedIndex 
                  ? 'bg-[#C99F72] w-6' 
                  : 'bg-[#C99F72]/25 w-1.5 hover:bg-[#C99F72]/40'
              }`}
              onClick={() => scrollTo(index)}
              aria-label={`Aller au slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-3xl text-center space-y-6">
        {/* <h1 className="pb-2 font-black text-3xl md:text-4xl text-gray-800">
          Nos engagements
        </h1> */}
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed px-4">
          Chez <span className="text-[#F2CF05] font-semibold">Holding</span>, nous
          mettons notre savoir-faire au service de vos projets pour créer des
          espaces à la fois esthétiques, durables et harmonieux.
        </p>
      </div>
    </div>
  );
};

