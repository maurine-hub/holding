import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Eye, Flag, Gem } from "lucide-react";

export const Mission = () => {
  const experience = [
    {
      title: "Notre mission",
      description:
        "Fournir des solutions de revêtement innovantes et durables qui transforment les espaces de vie et de travail de nos clients.",
      icon: <Flag size={50} />,
    },
    {
      title: "Notre vision",
      description:
        "Nous sommes une société de conseil et de services de revêtement haut de gamme, spécialisée dans la vente de produits minéraux et de services de revêtement haut de gamme pour sols et murs.",
      icon: <Eye size={50} />,
    },
    {
      title: "Nos valeurs",
      description:
        "Nos avons des valeurs fondamentales d'intégrité, de qualité, d'innovation et de service client qui guident toutes nos actions.",
      icon: <Gem size={50} />,
    },
  ];

  return (
    <div className="px-4 py-12 mt-6">
      <h1 className="text-3xl md:text-4xl font-bold mb-14 text-center ">
        Notre entreprise
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {experience.map((mission, index) => (
          <Card key={index} className="flex flex-col items-center shadow-lg ">
            <div className="w-12 h-12 bg-gradient-to-br from-[#C99F72] to-[#F2CF05] p-8 rounded-full flex items-center justify-center">
              <span className="text-white/70">{mission.icon}</span>
            </div>
            <CardContent>
              <CardTitle className="text-xl text-black font-semibold text-center  py-4">
                {mission.title}
              </CardTitle>
              <CardDescription className="text-base md:text-lg text-center text-gray-600">
                {mission.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
