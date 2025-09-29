"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export const CTA = () => {
  return (
    <div className="mt-20 px-4 flex flex-col justify-center items-center">
      <div
        className="flex flex-col md:flex-row w-full " >
        <div className="relative md:basis-[60%] overflow-hidden  h-64 md:h-auto ">
          <Image
            src="https://images.unsplash.com/photo-1633119712778-30d94755de54?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y3Vpc2luZSUyMGZhaXRlJTIwYXZlYyUyMG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D"
            alt="Enterprise"
            fill
          />
        </div>

        <div className="basis-[50%] flex flex-col justify-center text-end items-end rounded-l-full bg-black/30 -ml-16 z-10 p-10">
          <h1 className="text-2xl md:text-4xl font-bold mb-16 leading-tight">
            Solliciter nos produits et services de revêtement et autres
          </h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sunt
            possimus modi et quis non id eum libero! Aliquam voluptatem ullam
            reprehenderit reiciendis molestias sed commodi earum cupiditate,
            vero fugiat incidunt.
          </p>
          <Button size="lg" variant="gold" className="mt-8">
            Contactez-nous
          </Button>
        </div>
        </div>
    </div>
  );
};
