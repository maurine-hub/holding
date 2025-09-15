import Image from "next/image";
import { Hero } from "./home/components/hero";
import { Enterprise } from "./home/components/enterprise";
import { Products } from "./home/components/products";
import { Advantage } from "./home/components/advantage";

export default function Home() {
  return (
    <div className=" ">
      <Hero />
      <Enterprise />
      <Products />
      <Advantage />
      
    </div>
  );
}
