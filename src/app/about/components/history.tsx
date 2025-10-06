import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export const History = () => {
  return (
    <div className="bg-[#c99f72]/15 py-12 px-4 mt-16 flex flex-col justify-center items-center">
      <h1 className="text-3xl md:text-4xl font-bold mb-10 text-black">
        Notre histoire
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
        <div className="relative flex flex-col justify-center">
          <div className="hidden md:flex bg-[#c99f72] h-6 w-36 absolute top-6 rounded-r-full" />
          <p className="mb-6 text-base md:text-lg text-gray-700 leading-relaxed">
            Fondée en 2010,{" "}
            <span className="text-[#F2CF05] font-semibold ">HGT Holding</span>{" "}
            est une société de conseil et de services de revêtement haut de
            gamme, spécialisée dans la vente de produits minéraux et de services
            de revêtement haut de gamme pour sols et murs.
          </p>
        </div>

        <div className="border-2 border-[#c99f72] border-dotted p-1 rounded-lg ">
          <div className="relative overflow-hidden rounded-lg  h-64 md:h-96">
            <Image
              src="https://images.unsplash.com/photo-1721523257374-5f1f7005a011?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGN1aXNpbmUlMjBmYWl0ZSUyMGF2ZWMlMjBtYXJicmV8ZW58MHx8MHx8fDA%3D"
              alt="Enterprise"
              fill
              // className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
