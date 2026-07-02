"use client";

import Container from "@/components/container";
import Wave from "@/components/wave";
import { redes } from "@/data/redes";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    <section id="inicio" className="mt-[60px] w-full h-[80vh]  overflow-hidden md:overflow-visible relative">
      <Container className=" w-full flex justify-between py-[200px] relative z-[2] max-md:flex-col max-md:items-center max-md:text-center max-md:gap-10  px-4 md:px-0">
        {/* Texto e botões */}
        <div className="max-md:flex max-md:flex-col max-md:items-center">
          <div className="font-bold text-[40px] text-[#9840E2]">
            Matheus Tófani
          </div>

          <div className="text-[70px] font-bold leading-tight max-md:text-[40px] max-md:mt-2 h-[100px] flex items-center justify-center md:h-auto md:block">
            <Typewriter
              words={['Crie seu site profissional', 'Desenvolvedor Full Stack', 'Crie sua landing page']}
              loop
              cursor
              cursorStyle="|"
              typeSpeed={50}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </div>

          <div className="flex gap-5 items-center mt-6 max-md:flex-col">
            <a href="/MatheusTofani_FrontEnd.pdf"
  download>
              <button  className="cursor-pointer w-[180px] relative px-6 py-3 rounded-xl text-white font-semibold backdrop-blur-md bg-[linear-gradient(135deg,#9840E2_0%,#D6A0EB_100%)] bg-opacity-80 border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_40px_rgba(152,64,226,0.6)]">
                Baixar CV
              </button>
            </a>

            <ul className="flex gap-5 mt-3 max-md:justify-center">
              {redes.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[#9840E2] text-[30px] cursor-pointer transform transition-transform duration-300 hover:-translate-y-2"
                  >
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Imagem */}
        <img
          className="float w-[350px] max-md:w-[200px] max-md:mx-auto"
          src="/logo/simbolo.png"
          alt=""
        />
      </Container>

      <Wave className=" bottom-0 z-[-10]" />
    </section>
  );
};

export default Hero;
