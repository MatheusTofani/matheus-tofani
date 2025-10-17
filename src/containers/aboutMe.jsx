import Container from "@/components/container";
import { skills } from "@/data/skills";

const AboutMe = () => {
  return (
    <section className="bg-[#202020] pt-[200px] flex flex-col items-center justify-center text-[#f2f2f3]" id="about" >
      <Container
        className={
          "w-full flex justify-between flex-col lg:flex-row items-center lg:items-start gap-[50px]  px-4 md:px-0"
        }
      >
        {/* SOBRE MIM */}
        <article className="w-full lg:w-[600px] text-center lg:text-left">
          <h2 className="text-[32px] lg:text-[40px] font-bold mb-4 text-center lg:text-left">
            Sobre Mim
          </h2>

          <p className="text-[16px] leading-relaxed">
            Olá! Me chamo Matheus e sou formado como Desenvolvedor Full-Stack pela EBAC – Escola Britânica de Artes Criativas e Tecnologia.
          </p>

          <p className="mt-3 text-[16px] leading-relaxed">
            Atualmente, meu principal objetivo é aprimorar minhas habilidades em Back-End e refinar ainda mais minha atuação em Front-End, com foco em sempre estar evoluindo e conhecendo novas tecnologias.
          </p>

          <p className="mt-3 text-[16px] leading-relaxed">
            Sou uma pessoa analítica, comprometida com a colaboração em equipe e movida por desafios que envolvam criatividade, performance e boas práticas. Acredito em um ambiente de trabalho dinâmico, produtivo e com foco em soluções reais.
          </p>

          <img
            src="/github.png"
            alt="Desenho de Matheus"
            className="mx-auto rounded-full mt-8 h-[200px] sm:h-[250px] lg:h-[300px] object-cover"
          />
        </article>

        {/* FERRAMENTAS */}
        <article className="w-full lg:w-[400px]">
          <h2 className="text-[32px] lg:text-[40px] font-bold mb-4 text-center">
            Ferramentas
          </h2>

          <ul className="flex flex-col gap-5">
            {skills.map((skill, index) => (
              <li key={index} className="w-full">
                <div className="flex items-center justify-between text-[16px]">
                  <p>{skill.name}</p>
                  <span>{skill.href}</span>
                </div>

                <div className="h-4 w-full rounded-full bg-[#383838] relative overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E1D2EF] via-[#D6A0EB] to-[#9840E2] transition-all duration-700"
                    style={{ width: skill.href }}
                  ></div>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </Container>
    </section>
  );
};

export default AboutMe;
