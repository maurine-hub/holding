import Image from "next/image";
import { Button } from "@/components/ui/button";



export const Hero = () => {
  return (
    <div className="flex gap-2 w-full h-screen items-center mt-20">
      <div className="flex flex-col justify-center h-full px-8 w-[40%] ">
        <h3 className="text-5xl font-bold mb-6  ">Service de revêtement du sol et mural, vente des produits de revêtement</h3>
        <Button variant="default" className="w-fit">Contact</Button>
      </div>
      <div className="flex items-center h-screen w-[60%] ">
        <div className="h-screen w-full bg-gray-100 rounded-l-[70 %] overflow-hidden flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1560185008-b033106af5c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJldiVDMyVBQXRlbWVudCUyMGRlJTIwc29sfGVufDB8fDB8fHww"
            alt="Hero"
            width={500}
            height={500}
            className="object-cover h-screen w-full"
          />
        </div>
      </div>
    </div>
  );
};