import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { ConnectionStatus } from "@/components/ConnectionStatus";
import { PwaRegister } from "@/components/PwaRegister";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bairro Conectado IA",
  description: "Aplicativo comunitário para organizar moradores, demandas, listas físicas e convites.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Bairro IA",
    statusBarStyle: "default"
  }
};

export const viewport: Viewport = {
  themeColor: "#FFD400",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen overflow-x-hidden">
        <PwaRegister />
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col bg-white">
          <ConnectionStatus />
          <AppHeader />
          <main className="flex-1 px-4 pb-28 pt-5 md:px-6 md:pb-8">{children}</main>
        </div>
        <Link
          href="/moradores/novo"
          className="fixed bottom-24 right-4 z-40 rounded-full border-2 border-black bg-bairro-amarelo px-5 py-4 text-sm font-black text-black shadow-[4px_4px_0_#111] md:bottom-6"
        >
          Novo Morador
        </Link>
        <BottomNav />
      </body>
    </html>
  );
}
