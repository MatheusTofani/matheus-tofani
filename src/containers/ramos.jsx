import Container from "@/components/container";
import {
    BriefcaseBusiness,
    Building2,
    HeartHandshake,
    Hotel,
    Scissors,
    ShoppingBag,
    UserRound,
} from "lucide-react";

const ramos = [
    {
        nome: "Psicologos",
        descricao: "Sites acolhedores para apresentar abordagem, especialidades, contato e agendamento.",
        icon: HeartHandshake,
        destaque: "Confiança e acolhimento",
    },
    {
        nome: "Advogados",
        descricao: "Páginas profissionais para destacar áreas de atuação, autoridade e canais de atendimento.",
        icon: BriefcaseBusiness,
        destaque: "Credibilidade jurídica",
    },
    {
        nome: "Pousadas e sitios",
        descricao: "Sites visuais para mostrar ambientes, hospedagens, localização e pedidos de reserva.",
        icon: Hotel,
        destaque: "Reservas e experiência",
    },
    {
        nome: "Empresas",
        descricao: "Presença digital clara para apresentar serviços, diferenciais, equipe e gerar novos contatos.",
        icon: Building2,
        destaque: "Marca forte online",
    },
    {
        nome: "Salão",
        descricao: "Sites modernos para divulgar serviços, profissionais, horários e facilitar agendamentos.",
        icon: Scissors,
        destaque: "Beleza que converte",
    },
    {
        nome: "Lojas",
        descricao: "Vitrines digitais para exibir produtos, promoções, catálogos e direcionar vendas.",
        icon: ShoppingBag,
        destaque: "Produtos em destaque",
    },
    {
        nome: "Sites pessoais",
        descricao: "Portfólios e páginas autorais para apresentar trajetória, projetos e formas de contato.",
        icon: UserRound,
        destaque: "Sua imagem profissional",
    },
];

export default function Ramos() {
    return (
        <section id="ramos" className="scroll-mt-24 bg-[#202020] py-24 text-[#f2f2f3] max-md:py-16">
            <Container className="px-4 md:px-0">
                <div className="mx-auto max-w-[760px] text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.35em] text-[#D6A0EB]">
                        Ramos de atuação
                    </span>
                    <h2 className="mt-4 text-[48px] font-bold leading-tight max-md:text-[34px]">
                        Sites pensados para o seu tipo de negócio
                    </h2>
                    <p className="mt-5 text-lg leading-8 text-white/70 max-md:text-base">
                        Cada segmento precisa comunicar de um jeito. Crio páginas com visual,
                        estrutura e chamadas sob medida para transformar visitantes em contatos.
                    </p>
                </div>

                <div className="mt-14 grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
                    {ramos.map((ramo, index) => {
                        const Icon = ramo.icon;

                        return (
                            <article
                                key={ramo.nome}
                                className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-2 hover:border-[#D6A0EB]/60 hover:bg-white/[0.07] ${index === 0 || index === 2 ? "lg:translate-y-8" : ""
                                    }`}
                            >
                                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#9840E2]/20 blur-2xl transition duration-300 group-hover:bg-[#D6A0EB]/30"></div>

                                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#9840E2_0%,#D6A0EB_100%)] text-white shadow-[0_10px_30px_rgba(152,64,226,0.35)]">
                                    <Icon size={28} strokeWidth={1.8} />
                                </div>

                                <div className="relative mt-7">
                                    <span className="text-sm font-semibold text-[#D6A0EB]">
                                        {ramo.destaque}
                                    </span>
                                    <h3 className="mt-2 text-2xl font-bold">{ramo.nome}</h3>
                                    <p className="mt-4 leading-7 text-white/65">{ramo.descricao}</p>
                                </div>

                                <div className="relative mt-7 h-[1px] w-full bg-white/10">
                                    <div className="h-full w-12 bg-[#D6A0EB] transition-all duration-300 group-hover:w-full"></div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    )
}
