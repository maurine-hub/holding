import { HeroSection } from "@/components/heroSection";
import { History } from "./components/history";
import { Mission } from "./components/mission";

export default function About() {
  return (
    <div>
      <HeroSection
        title="À propos de nous"
        description="Vente de produits minéraux et services de revêtement haut de gamme pour sols et murs"
        image="https://images.unsplash.com/photo-1633119712778-30d94755de54?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y3Vpc2luZSUyMGZhaXRlJTIwYXZlYyUyMG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D"
      />
      <History />
      <Mission />
    </div>
  );
}
