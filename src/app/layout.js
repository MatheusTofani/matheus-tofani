import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});



export const metadata = {
  title: "Matheus Tofani | Desenvolvedor Front-End",
  description: "Desenvolvedor Front-End especializado em React, Next.js e Tailwind CSS. Experiência com integração de APIs, performance, acessibilidade e desenvolvimento de interfaces modernas e responsivas.",
  icons: {
    icon: "/logo/fav.png ",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable}  antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
