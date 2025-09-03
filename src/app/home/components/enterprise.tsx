import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export const Enterprise = () => {
  return (
    <section className="flex flex-col w-full py-12 px-4 justify-center items-center bg-[#c99f72]/30">
      <h1 className="text-2xl md:text-4xl font-bold mb-16">Qui sommes-nous?</h1>
      <div className="flex flex-col md:flex-row">
        <Image src="/images/fond.jpg" alt="Enterprise" width={500} height={500} className="md:w-40% rounded-lg shadow-md" />
        <p className="md:w-60% md:ml-8 text-base md:text-lg text-gray-700 leading-relaxed">
          Bienvenue chez HGT Holding, votre spécialiste dans la vente de
          produits minéraux et de services de revêtement haut de gamme pour sols
          et murs. Notre expertise et notre passion pour les matériaux nobles
          nous permettent de sublimer tous vos espaces, résidentiels ou
          professionnels.
        </p>
      </div>
      <Button size="lg" variant="chestnut">Lire la suite</Button>
    </section>
  );
};
