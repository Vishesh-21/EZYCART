import { Container } from "../../components/container";
import HeroSection from "./components/hero-section";
import { LatestProducts } from "./components/latest-products";

export const HomePage = () => {
  return (
    <Container className="mt-8">
      <HeroSection />
      <LatestProducts />
    </Container>
  );
};
