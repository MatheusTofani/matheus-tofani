import Container from "@/components/container";
import Wave from "@/components/wave";
import { navs } from "@/data/nav";
import { redes } from "@/data/redes";

const Footer = () => {
  return (
    <footer className="relative bg-[#9840E2] pt-[150px] pb-[50px] sm:pt-[200px] sm:pb-[80px] z-[1]">
      {/* Onda */}
      <Wave className="top-0 rotate-180" />

      <Container className="flex flex-col lg:flex-row items-center lg:items-start justify-between text-[#f2f2f3] relative z-10 gap-10 lg:gap-0">
        {/* Logo */}
        <img className="h-[80px] sm:h-[100px]" src="/logo/simbolo.png" alt="Logo" />

        {/* Navegação e Redes */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 w-full lg:w-auto">
          {/* Navegação */}
          <div className="text-center lg:text-left">
            <p className="text-[32px] sm:text-[40px] font-bold mb-4">Navegação</p>
            <ul className="flex flex-col gap-2 sm:gap-3 text-[16px] sm:text-[20px]">
              {navs.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="hover:opacity-70 cursor-pointer transition-opacity duration-300"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes */}
          <div className="text-center lg:text-left">
            <p className="text-[32px] sm:text-[40px] font-bold mb-4">Redes</p>
            <ul className="flex gap-4 sm:gap-5 justify-center lg:justify-start">
              {redes.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-white text-[24px] sm:text-[30px] cursor-pointer transform transition-transform duration-300 hover:-translate-y-2"
                  >
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
