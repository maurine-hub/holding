import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const Products = () => {

  const products = [
    {
      image: "https://images.unsplash.com/photo-1558346648-9757f2fa4474?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFyYnJlfGVufDB8fDB8fHww",
      title: "Marbre",
      description: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi quibusdam beatae voluptatum sed amet, inventore ut, incidunt nihil deleniti labore ipsa libero! Maiores corporis ad dolorum sint, in ut deserunt?  ",
    },
    {
      image: "https://images.unsplash.com/photo-1557533618-abdc7b3ae7b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhdmllcnxlbnwwfHwwfHx8MA%3D%3D",
      title: "Gravier",
      description: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi quibusdam beatae voluptatum sed amet, inventore ut, incidunt nihil deleniti labore ipsa libero! Maiores corporis ad dolorum sint, in ut deserunt?",
    }
  ]

  return(
    <div className="px-4 my-16">
      <div className="flex justify-between">
        <h1 className="text-2xl md:text-4xl font-bold mb-10">Nos produits phares</h1>
        <p className="underline underline-offset-6  ">Voir plus </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">  
        {products.map((product, index ) => (

          <Card key={index}>
            <CardContent>
              <Image src={product.image} alt= "" width={200} height={200} className="w-full" />
              <CardHeader className="mt-4 p-0">
                <CardTitle className="text-xl font-bold">{product.title}</CardTitle>
                <CardDescription className="text-base md:text-lg  text-gray-600">{product.description}</CardDescription>
              </CardHeader>
              <div className="flex justify-end gap-4 mt-8">
                <Button size="lg" variant="gold">
                  Plus d'options
                </Button>
                <Button size="lg" variant="chestnut">
                  Nous contacter
                </Button>
              </div>
            </CardContent>
          </Card>
          
        ))}
      
      </div>
    </div>
  )
}