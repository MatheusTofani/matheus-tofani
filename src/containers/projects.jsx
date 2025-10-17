"use client";

import Container from "@/components/container";
import { project } from "@/data/projects";
import { useState } from "react";
import { X } from "lucide-react"; 

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="py-[100px] bg-[#202020] text-[#f2f2f3]" id="projects">
      <Container>
        <h6 className="text-[32px] sm:text-[40px] font-bold mb-10 text-center">Projetos</h6>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 justify-items-center">
          {project.map((item, index) => (
            <li
              key={index}
              onClick={() => setSelectedProject(item)}
              className="relative cursor-pointer w-[90%] sm:w-[300px] lg:w-[350px] h-[200px] sm:h-[220px] rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105 group"
            >
              <img
                className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
                src={item.image}
                alt={item.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000cc] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <h3 className="text-lg sm:text-xl font-semibold text-center px-2">{item.name}</h3>
              </div>
            </li>
          ))}
        </ul>

        {/* Modal do projeto */}
        {selectedProject && (
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#2a2a2a] rounded-2xl p-6 sm:p-10 w-full max-w-[800px] shadow-[0_8px_40px_rgba(0,0,0,0.6)] overflow-y-auto max-h-[90vh]"
            >
              {/* Botão de fechar */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-[#f2f2f3] hover:text-[#D6A0EB] transition-colors cursor-pointer"
              >
                <X size={24} />
              </button>

              {/* Imagem do projeto */}
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="w-full h-[200px] sm:h-[300px] object-cover rounded-xl mb-4"
              />

              {/* Informações */}
              <h2 className="text-[24px] sm:text-[28px] font-bold mb-2">{selectedProject.name}</h2>
              <p className="text-[#d0d0d0] mb-4">{selectedProject.description}</p>

              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 px-6 py-3 rounded-xl text-white font-semibold backdrop-blur-md bg-[linear-gradient(135deg,#9840E2_0%,#D6A0EB_100%)] border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_40px_rgba(152,64,226,0.6)] text-center"
              >
                Ver Projeto
              </a>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default Projects;
