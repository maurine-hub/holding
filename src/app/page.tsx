import Image from "next/image";
import { Hero } from "./home/components/hero";
import { Enterprise } from "./home/components/enterprise";

export default function Home() {
  return (
    <div className=" ">
      <Hero />
      <Enterprise />
    </div>
  );
}
