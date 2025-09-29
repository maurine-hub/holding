import Image from "next/image"
import { Check } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UserCheck, PhoneCall, ShieldCheck, WandSparkles, Gem, CalendarCheck } from "lucide-react"
export const Advantage = () => {
  const advantages = [
    {
      icon: <ShieldCheck size={40}/>,
      title: "Produits de qualité",
      description: "Matériaux haut de gamme pour un rendu durable et esthétique",
    },
    {
      icon: <UserCheck size={40}/>,
      title: "Services personnalisés",
      description: "Conseils adaptés à vos besoins. Accompagnement de la conception à la réalisation.",
    },
    {
      icon: <Gem size={40}/>,
      title: "Rapport qualité/prix",
      description: "Des prix compétitifs sans compromis sur la qualité.",
    },    
    {
      icon: <CalendarCheck size={40}/>,
      title: "respect des délais",
      description: "Livraison et pose dans les délais convenus.",
    },
    {
      icon: <WandSparkles size={40}/>,
      title: "innovation & style",
      description: "Des designs modernes qui subliment vos espaces.",
    },
    {
      icon: <PhoneCall size={40}/>,
      title: "Disponibilité",
      description: "Une équipe toujours à l’écoute pour répondre rapidement à vos attentes.",
    },

  ]
  

  return (
    <div className="bg-[#c99f72]/15 py-12 px-4 flex flex-col justify-center items-center">
      <h1 className="text-2xl md:text-4xl font-bold mb-16">Pourquoi nous choisir ?</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">  
        {advantages.map((advantage, index ) => (
          <Card key={index}>
            <CardContent>
                <div className="w-12 h-12 bg-gradient-to-br from-[#C99F72] to-[#F2CF05] p-8 rounded-full flex items-center justify-center">
                  <span className="text-white/70">{advantage.icon}</span>
                </div>
              <div className="flex items-center gap-4">
                <div>
                  <CardTitle className="text-xl text-black  py-4">{advantage.title}</CardTitle>
                  <CardDescription className="text-base md:text-lg  text-gray-600" >
                    {/* <Check size="20" className="text-[#C99F72] mr-2" /> */}
                    {advantage.description}
                  </CardDescription>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}