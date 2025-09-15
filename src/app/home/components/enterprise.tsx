import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export const Enterprise = () => {
  return (
    <section className="flex flex-col w-full py-12 px-4 justify-center items-center bg-[#c99f72]/15">
      <h1 className="text-2xl md:text-4xl font-bold mb-16">Qui sommes-nous?</h1>
      <div className="flex flex-col md:flex-row w-full gap-8">
        <div className="relative md:basis-[40%] overflow-hidden rounded-lg shadow-md h-64 md:h-96">
          <Image
            src="https://images.unsplash.com/photo-1721523257374-5f1f7005a011?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGN1aXNpbmUlMjBmYWl0ZSUyMGF2ZWMlMjBtYXJicmV8ZW58MHx8MHx8fDA%3D"
            alt="Enterprise"
            fill
            // className="object-cover w-full h-full"
          />
        </div>
        <div className="basis-[60%]">
          <p className="mb-10 text-base md:text-lg text-gray-700 leading-relaxed">
            Bienvenue chez{" "}
            <span className="text-[#F2CF05] font-semibold ">HGT Holding</span>,
            votre spécialiste dans la vente de produits minéraux et de services
            de revêtement haut de gamme pour sols et murs. Notre expertise et
            notre passion pour les matériaux nobles nous permettent de sublimer
            tous vos espaces, résidentiels ou professionnels.
          </p>
          <Button size="lg" variant="chestnut">
            Lire la suite
          </Button>
        </div>
      </div>
    </section>
  );
};
