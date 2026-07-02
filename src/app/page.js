import Header from "@/containers/header";
import Hero from "@/containers/hero";
import ComoTrabalho from "@/containers/como-trabalho";
import Footer from "@/containers/footer";
import Ramos from "@/containers/ramos";
import Servicos from "@/containers/servicos";


export default function Home() {
  return (
    <main className="overflow-x-hidden ">
      <Header />
      <Hero />
      <Ramos />
      <Servicos />
      <ComoTrabalho />
      <Footer />
    </main>
  );
}
