"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationItem } from "@/types/navigation";

const items: NavigationItem[] = [
  { label: "Início", href: "/" },
  { label: "Moradores", href: "/moradores" },
  { label: "Novo", href: "/moradores/novo" },
  { label: "Demandas", href: "/demandas" },
  { label: "WhatsApp", href: "/whatsapp" },
  { label: "Mais", href: "/mais" }
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-black bg-white px-2 pb-[max(env(safe-area-inset-bottom),0.25rem)] pt-2 md:hidden">
      <div className="grid grid-cols-6 gap-1">
        {items.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-14 items-center justify-center rounded-lg px-1 text-center text-[11px] font-black ${active ? "bg-bairro-amarelo text-black" : "text-bairro-texto"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
