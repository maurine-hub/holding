import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Eye, ArrowRight } from "lucide-react";
import Link from "next/link";

export const Service = () => {
  const services = [
    {
      title: "Revêtement de sol",
      description:
        "Nous assurons une livraison rapide et sécurisée de vos matériaux directement sur votre chantier.",
      image:
        "https://images.unsplash.com/photo-1532467411038-57680e3dc0f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFyYnJlfGVufDB8fDB8fHww",
    },
    {
      title: "Revêtement mural",
      description:
        "Nous assurons une livraison rapide et sécurisée de vos matériaux directement sur votre chantier.",
      image:
        "https://images.unsplash.com/photo-1551554781-c46200ea959d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWFyYnJlfGVufDB8fDB8fHww",
    },
    {
      title: "Pose et installation",
      description:
        "Nous assurons une livraison rapide et sécurisée de vos matériaux directement sur votre chantier.",
      image:
        "https://images.unsplash.com/photo-1599600540907-62e9b06e6597?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];
  return (
    <div className="bg-gray-100 px-4 py-16 ">
      <h1 className="text-2xl md:text-4xl font-bold mb-10 text-center ">
        Nos Services
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4">
        {services.map((service, index) => (
          <Card key={index} className="shadow-lg p-0 group overflow-hidden">
            <Image
              src={service.image}
              alt={service.title}
              width={400}
              height={400}
              className="w-full "
            />
            <CardHeader className="flex justify-between items-center ">
              <CardTitle className="text-xl">{service.title}</CardTitle>
              {/* <Button size="sm" variant="gold" className="rounded-full ">
                </Button> */}
              <Eye
                size={25}
                className="text-[#c99f72] group-hover:animate-bounce"
              />
            </CardHeader>
            <CardContent className="mb-6">
              <p className="text-gray-600 mb-2 ">{service.description}</p>
              <Link
                href=""
                className="text-[#c99f72] underline underline-offset-4 text-sm"
              >
                En savoir plus ...
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Button size="lg" variant="chestnut" className="group">
          Voir plus
          <ArrowRight
            size={15}
            className="ml-2 text-[#c99f72] group-hover:text-white"
          />
        </Button>
      </div>
    </div>
  );
};
