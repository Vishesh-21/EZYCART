import { Container } from "./components/container";
import { Navbar } from "./components/navbar/navbar";
import { AppRoutes } from "./routes/routes";

export const App = () => {
  return (
    <Container>
      {/* nav bar */}
      <Navbar />

      {/* main content  */}
      <AppRoutes />

      {/* footer  */}
    </Container>
  );
};
