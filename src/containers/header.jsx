"use client";

import Container from "@/components/container";
import Logo from "@/components/logo";
import { navs } from "@/data/nav";
import Link from "next/link";
import { useEffect, useState } from "react";

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleOpen = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            setIsScrolled(scrollTop > window.innerHeight);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`w-full fixed top-0 left-0 z-[50] shadow transition-colors duration-300 ${isScrolled
                ? "bg-[#202020] text-[#f2f2f3]"
                : "bg-[#f2f2f3] text-[#202020]"
                }`}
        >
            <Container className="flex items-center justify-between w-full h-20 relative px-4 md:px-0">
                {/* LOGO */}
                <Link href="#inicio" onClick={closeMenu} aria-label="Ir para o início">
                    <Logo
                        className={`h-10 transition duration-300 ${isScrolled ? "fill-[#f2f2f3]" : "fill-[#202020]"
                            }`}
                    />
                </Link>

                {/* NAV DESKTOP */}
                <nav className="hidden md:block">
                    <ul className="flex items-center gap-2">
                        {navs.map((nav) => (
                            <li key={nav.href}>
                                <Link
                                    href={nav.href}
                                    className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-200 ${nav.name === "Contato"
                                        ? "bg-[#9840E2] text-white hover:bg-[#D6A0EB] hover:text-[#202020]"
                                        : "hover:bg-[#9840E2]/10 hover:text-[#9840E2]"
                                        }`}
                                >
                                    {nav.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* BOTÃO MOBILE */}
                <button
                    type="button"
                    aria-label="Abrir menu de navegação"
                    aria-expanded={isOpen}
                    onClick={handleOpen}
                    className="flex h-5 w-6 cursor-pointer flex-col justify-between md:hidden"
                >
                    <span
                        className={`h-[4px] w-full rounded transition-all duration-300 ${isScrolled ? "bg-[#f2f2f3]" : "bg-[#202020]"
                            } ${isOpen ? "rotate-45 translate-y-[8px]" : ""}`}
                    ></span>
                    <span
                        className={`h-[4px] w-full rounded transition-all duration-300 ${isScrolled ? "bg-[#f2f2f3]" : "bg-[#202020]"
                            } ${isOpen ? "opacity-0" : "opacity-100"}`}
                    ></span>
                    <span
                        className={`h-[4px] w-full rounded transition-all duration-300 ${isScrolled ? "bg-[#f2f2f3]" : "bg-[#202020]"
                            } ${isOpen ? "-rotate-45 -translate-y-[8px]" : ""}`}
                    ></span>
                </button>

                {/* MENU MOBILE */}
                <div
                    className={`absolute left-4 right-4 top-24 rounded-3xl border border-white/10 bg-[#202020] text-[#f2f2f3] shadow-[0_25px_70px_rgba(0,0,0,0.35)] flex flex-col items-center gap-3 p-5 transition-all duration-500 md:hidden ${isOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-10 pointer-events-none"
                        }`}
                >
                    {navs.map((nav) => (
                        <Link
                            key={nav.href}
                            href={nav.href}
                            className={`w-full rounded-2xl px-4 py-3 text-center font-semibold transition duration-200 ${nav.name === "Contato"
                                ? "bg-[#9840E2] text-white hover:bg-[#D6A0EB] hover:text-[#202020]"
                                : "hover:bg-white/10 hover:text-[#D6A0EB]"
                                }`}
                            onClick={closeMenu}
                        >
                            {nav.name}
                        </Link>
                    ))}
                </div>
            </Container>

            {/* LINHA GRADIENTE INFERIOR */}
            <div className="w-full h-1 bg-gradient-to-r from-[#E1D2EF] via-[#D6A0EB] to-[#9840E2] bg-[length:200%_200%] animate-gradient-x"></div>
        </header>
    );
};

export default Header;
