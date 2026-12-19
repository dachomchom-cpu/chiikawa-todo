import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans_KR, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/context/GameContext";
import { AuthProvider } from "@/context/AuthContext";
import { AppShell } from "@/components/layout/AppShell";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const ibmPlexSansKr = IBM_Plex_Sans_KR({
  variable: "--font-ibm-plex-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Kusa Labor — 오늘의 노동 일지",
  description: "치이카와 세계관 기반 게이미피케이션 투두 앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${archivo.variable} ${ibmPlexSansKr.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AuthProvider>
          <GameProvider>
            <AppShell>{children}</AppShell>
          </GameProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
