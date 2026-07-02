import Container from "@/components/container";
import Logo from "@/components/logo";
import { navs } from "@/data/nav";
import { redes } from "@/data/redes";
import Link from "next/link";

export default function Footer() {
    return (
        <footer id="contato" className="scroll-mt-24 bg-[#151515] text-[#f2f2f3]">
            <Container className="px-4 py-14 md:px-0">
                <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr] gap-10 border-b border-white/10 pb-10 max-md:grid-cols-1">
                    <div>
                        <Logo className="h-12 fill-[#f2f2f3]" />
                        <p className="mt-5 max-w-[420px] leading-7 text-white/65">
                            Criação de sites profissionais, hospedagem configurada e suporte inicial para seu projeto começar com segurança.
                        </p>
                        <a
                            href="https://wa.me/5531991580240"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-flex rounded-xl bg-[linear-gradient(135deg,#9840E2_0%,#D6A0EB_100%)] px-6 py-3 font-semibold text-white shadow-[0_10px_35px_rgba(152,64,226,0.35)] transition duration-300 hover:-translate-y-1"
                        >
                            Falar pelo WhatsApp
                        </a>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold">Navegação</h3>
                        <nav className="mt-5 flex flex-col gap-3">
                            {navs.map((nav) => (
                                <Link
                                    key={nav.href}
                                    href={nav.href}
                                    className="text-white/65 transition duration-200 hover:text-[#D6A0EB]"
                                >
                                    {nav.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold">Redes</h3>
                        <div className="mt-5 flex gap-4">
                            {redes.map((rede) => (
                                <a
                                    key={rede.href}
                                    href={rede.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-2xl text-[#D6A0EB] transition duration-300 hover:-translate-y-1 hover:border-[#D6A0EB]/60 hover:bg-white/[0.08]"
                                >
                                    {rede.icon}
                                </a>
                            ))}
                        </div>
                        <p className="mt-5 text-white/65">Matheus Tófani</p>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-7 text-sm text-white/45 max-md:flex-col max-md:text-center">
                    <p>© 2026 Matheus Tófani. Todos os direitos reservados.</p>
                    <p>Sites profissionais para negócios que querem crescer.</p>
                </div>
            </Container>
        </footer>
    );
}
