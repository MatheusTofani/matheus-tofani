import Container from "@/components/container";

const etapas = [
    {
        titulo: "Entendimento",
        descricao: "Conversamos sobre seu negócio, seus objetivos e o que o site precisa comunicar.",
    },
    {
        titulo: "Planejamento",
        descricao: "Definimos funcionalidades, estrutura das páginas, prioridades e cronograma.",
    },
    {
        titulo: "Desenvolvimento",
        descricao: "Construção do projeto com atualizações constantes para você acompanhar a evolução.",
    },
    {
        titulo: "Entrega",
        descricao: "Publicação do site e orientação para você entender como tudo funciona.",
    },
    {
        titulo: "Suporte",
        descricao: "Acompanhamento pós-entrega para ajustes, dúvidas e melhorias iniciais.",
    },
];

export default function ComoTrabalho() {
    return (
        <section id="processo" className="scroll-mt-24 bg-[#202020] py-24 text-[#f2f2f3] max-md:py-16">
            <Container className="px-4 md:px-0">
                <div className="mx-auto max-w-[760px] text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.35em] text-[#D6A0EB]">
                        Como eu trabalho
                    </span>
                    <h2 className="mt-4 text-[48px] font-bold leading-tight max-md:text-[34px]">
                        Um processo simples, transparente e acompanhado de perto
                    </h2>
                    <p className="mt-5 text-lg leading-8 text-white/70 max-md:text-base">
                        Você sabe exatamente em qual etapa o projeto está e o que será feito em seguida.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-5 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
                    {etapas.map((etapa, index) => (
                        <article
                            key={etapa.titulo}
                            className="group relative rounded-[26px] border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#D6A0EB]/60 hover:bg-white/[0.07]"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#9840E2_0%,#D6A0EB_100%)] text-lg font-bold text-white shadow-[0_10px_30px_rgba(152,64,226,0.35)]">
                                    {index + 1}
                                </span>
                                {index < etapas.length - 1 && (
                                    <span className="text-2xl text-[#D6A0EB] max-lg:hidden">↓</span>
                                )}
                            </div>

                            <h3 className="mt-7 text-xl font-bold">{etapa.titulo}</h3>
                            <p className="mt-4 leading-7 text-white/65">{etapa.descricao}</p>

                            <div className="mt-7 h-[1px] w-full bg-white/10">
                                <div className="h-full w-10 bg-[#D6A0EB] transition-all duration-300 group-hover:w-full"></div>
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
