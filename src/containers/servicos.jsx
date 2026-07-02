import Container from "@/components/container";
import { BadgeCheck, Cloud, Code2 } from "lucide-react";

const servicos = [
    {
        titulo: "Criação do site",
        descricao: "Desenvolvimento completo do layout, estrutura, páginas e chamadas para apresentar seu negócio com profissionalismo.",
        icon: Code2,
        etapa: "01",
    },
    {
        titulo: "Configuração de hospedagem",
        descricao: "Configuro o ambiente para deixar o site publicado, seguro e pronto para ser acessado pelos seus clientes.",
        icon: Cloud,
        etapa: "02",
    },
    {
        titulo: "Suporte garantido de 2 meses",
        descricao: "Após a entrega, você conta com suporte para ajustes, dúvidas e acompanhamento inicial do site no ar.",
        icon: BadgeCheck,
        etapa: "03",
    },
];

export default function Servicos() {
    return (
        <section id="servicos" className="relative scroll-mt-24 overflow-hidden bg-[#f2f2f3] py-24 text-[#202020] max-md:py-16">
            <div className="absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-[#D6A0EB]/30 blur-3xl"></div>
            <div className="absolute bottom-[-160px] right-[-80px] h-80 w-80 rounded-full bg-[#9840E2]/20 blur-3xl"></div>

            <Container className="relative px-4 md:px-0">
                <div className="grid grid-cols-[0.85fr_1.15fr] items-start gap-12 max-lg:grid-cols-1">
                    <div className="sticky top-28 max-lg:static">
                        <span className="text-sm font-bold uppercase tracking-[0.35em] text-[#9840E2]">
                            O que está incluso
                        </span>
                        <h2 className="mt-4 text-[48px] font-bold leading-tight max-md:text-[34px]">
                            Serviço completo para colocar seu site no ar
                        </h2>
                        <p className="mt-5 text-lg leading-8 text-[#202020]/70 max-md:text-base">
                            Você não recebe apenas uma página bonita. Eu cuido da criação,
                            publicação e suporte inicial para o site começar funcionando bem.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {servicos.map((servico) => {
                            const Icon = servico.icon;

                            return (
                                <article
                                    key={servico.titulo}
                                    className="group relative overflow-hidden rounded-[30px] border border-[#202020]/10 bg-white p-7 shadow-[0_20px_70px_rgba(32,32,32,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9840E2]/35 hover:shadow-[0_25px_80px_rgba(152,64,226,0.16)] max-md:p-6"
                                >
                                    <div className="absolute right-6 top-5 text-[72px] font-black leading-none text-[#9840E2]/5 transition duration-300 group-hover:text-[#9840E2]/10">
                                        {servico.etapa}
                                    </div>

                                    <div className="relative flex gap-6 max-md:flex-col max-md:gap-4">
                                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#202020] text-[#D6A0EB] shadow-[0_12px_35px_rgba(32,32,32,0.2)] transition duration-300 group-hover:bg-[linear-gradient(135deg,#9840E2_0%,#D6A0EB_100%)] group-hover:text-white">
                                            <Icon size={30} strokeWidth={1.8} />
                                        </div>

                                        <div>
                                            <h3 className="text-2xl font-bold">{servico.titulo}</h3>
                                            <p className="mt-3 max-w-[620px] leading-7 text-[#202020]/65">
                                                {servico.descricao}
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}
