import { Button } from "@/components/ui/button"
import Image from "next/image"

export const Requirements = () => {
  return (
    <div className="bg-gray-100 grid grid-cols-2 py-12 px-4 mt-6 justify-center items-center">
      <div className="">
        <h1 className="text-2xl font-semibold mb-4">Avez-vous un besoin particulier ? </h1>
        <p className="text-gray-600 text-base md:text-lg mb-10">
        Contactez-nous, nous proposons également des solutions sur mesure adaptées à vos projets d’aménagement intérieur et extérieur.
        </p>
        <Button variant="chestnut" size="lg">
          Contactez-nous
        </Button>

      </div>

    </div>
  )
}