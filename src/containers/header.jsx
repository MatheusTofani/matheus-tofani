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
                <Logo
                    className={`h-10 transition duration-300 ${isScrolled ? "fill-[#f2f2f3]" : "fill-[#202020]"
                        }`}
                />

                {/* NAV DESKTOP */}
                <nav className="hidden md:block">
                    <ul className="flex gap-5">
                        {navs.map((nav, index) => (
                            <li key={index}>
                                <Link
                                    href={nav.href}
                                    className="transition duration-200 hover:text-[#9840E2]"
                                >
                                    {nav.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* BOTÃO MOBILE */}
                <div
                    onClick={handleOpen}
                    className="flex flex-col justify-between h-5 w-6 cursor-pointer md:hidden"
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
                </div>

                {/* MENU MOBILE */}
                <div
                    className={`absolute top-20 left-0 w-full bg-[#9840E2] text-[#f2f2f3] flex flex-col items-center gap-5 py-6 transition-all duration-500 md:hidden ${isOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-10 pointer-events-none"
                        }`}
                >
                    {navs.map((nav, index) => (
                        <Link
                            key={index}
                            href={nav.href}
                            className="hover:text-[#9840E2] transition duration-200"
                            onClick={() => setIsOpen(false)}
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
