"use client";

import Container from "@/components/container";
import TiltImage from "@/components/tilt";
import { certificados } from "@/data/certificados";
import { work } from "@/data/work";
import { useState } from "react";

const Experience = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="text-[#f2f2f3] bg-[#202020] pt-[100px]" id="experience">
      <Container
        className={
          "flex flex-col lg:flex-row justify-between items-center lg:items-start gap-[50px]  px-4 md:px-0"
        }
      >
        {/* === CERTIFICADOS === */}
        <article className="w-full lg:w-[400px]">
          <div className="text-[32px] lg:text-[40px] font-bold mb-4 text-center">
            Certificados
          </div>
          <ul className="flex flex-col gap-5">
            {certificados.map((item, index) => (
              <li
                key={index}
                onClick={() => setSelectedCert(item)}
                className="w-full rounded-full h-[50px] border-2 border-[#9840E2] flex items-center justify-center hover:bg-[#9840E2] cursor-pointer transition-all text-center"
              >
                {item.name}
              </li>
            ))}
          </ul>
        </article>

        {/* === EXPERIÊNCIAS === */}
        <article className="w-full lg:w-[400px] relative">
          <div className="text-[32px] lg:text-[40px] font-bold text-center mb-6">
            Experiências
          </div>

          <ul className="relative text-center">
            {/* Linha da timeline */}
            <div className="absolute left-[15px] md:left-0 top-0 bottom-0 w-[2px] bg-[#9840E2]" />

            {work.map((item, index) => (
              <li key={index} className="mb-8 relative flex flex-col gap-2">
                {/* Bolinha centralizada */}
                <span className="absolute left-[9px] md:left-[-6px] top-0 w-4 h-4 bg-gradient-to-r from-[#E1D2EF] via-[#D6A0EB] to-[#9840E2] rounded-full border-2 border-[#202020] shadow-[0_0_10px_rgba(152,64,226,0.8)]"></span>

                <div className="ml-8">
                  <p className="text-[18px] lg:text-[20px] font-bold">
                    {item.name}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                    <div className="text-[16px]">{item.company}</div>
                    <div className="text-[14px] lg:text-[16px] text-[#9840E2]">
                      {item.duration}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </Container>

      {/* === MODAL DO CERTIFICADO === */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="overflow-y-hidden h-screen w-full bg-[#000000aa] fixed top-0 left-0 flex items-center justify-center z-50 p-4"
        >
          <TiltImage image={selectedCert.image} />
        </div>
      )}
    </section>
  );
};

export default Experience;
