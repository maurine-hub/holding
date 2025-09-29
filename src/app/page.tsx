import Image from "next/image";
import { Hero } from "./home/components/hero";
import { Enterprise } from "./home/components/enterprise";
import { Products } from "./home/components/products";
import { Advantage } from "./home/components/advantage";
import {Galery} from "./home/components/galery";
import { Service } from "./home/components/service";
import { CTA } from "./home/components/cta";

export default function Home() {
  return (
    <div className=" ">
      <Hero />
      <Enterprise />
      <Products />
      <Service />
      <Galery />
      <Advantage />
      <CTA />
      
    </div>
  );
}
