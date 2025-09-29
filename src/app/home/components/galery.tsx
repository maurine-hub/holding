import { Search } from "lucide-react";
import Link from "next/link";

export const Galery = () => {
  const images = [
    {
      image:
        "https://images.unsplash.com/photo-1558346648-9757f2fa4474?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFyYnJlfGVufDB8fDB8fHww",
      title: "Marbre",
    },
    {
      image:
        "https://images.unsplash.com/photo-1557533618-abdc7b3ae7b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhdmllcnxlbnwwfHwwfHx8MA%3D%3D",
      title: "Gravier",
    },
    {
      image:
        "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJldiVDMyVBQXRlbWVudCUyMGRlJTIwc29sfGVufDB8fDB8fHww",
      title: "Sol",
    },
    {
      image:
        "https://images.unsplash.com/photo-1558346648-9757f2fa4474?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFyYnJlfGVufDB8fDB8fHww",
      title: "Marbre",
    },
    {
      image:
        "https://images.unsplash.com/photo-1557533618-abdc7b3ae7b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhdmllcnxlbnwwfHwwfHx8MA%3D%3D",
      title: "Gravier",
    },
    {
      image:
        "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJldiVDMyVBQXRlbWVudCUyMGRlJTIwc29sfGVufDB8fDB8fHww",
      title: "Sol",
    },
  ];
  return (
    <div className="px-4 my-16">
      <h1 className="text-2xl md:text-4xl font-bold mb-4 ">
        Galerie
      </h1>
      <p className="text-lg md:text-lg mb-10 text-gray-600">Inspirez-vous de notre galerie pour trouver des matériaux de qualité</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4">
        {images.map((img, index) => (
          <div key={index} className="relative group mb-8">
            <img
              src={img.image}
              alt={img.title}
              className="w-full h-auto rounded-md "
            />
            <Link href="#">
            <div className="flex absolute inset-0 justify-center items-center bg-black/30  text-white p-4 rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity ">
              <Search size={22} className="" />
              {/* <p className="text-base  mt-2">{img.title}</p> */}
            </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
