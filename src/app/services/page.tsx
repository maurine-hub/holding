import { HeroSection } from "@/components/heroSection";
import { Introduction } from "./components/introduction";
import { Prestations } from "./components/prestations";
import { Requirements } from "./components/requirement";


export default function Services() {
  return (
    <div>
      <HeroSection
        title="Nos Services"
        description="Société de conseil et de services de revêtement haut de gamme."
        image="https://images.unsplash.com/photo-1633119712778-30d94755de54?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y3Vpc2luZSUyMGZhaXRlJTIwYXZlYyUyMG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D"
      />
      <Introduction />
      <Prestations />
      <Requirements />
    </div>
  )
}