"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function ConnectionStatus() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return (
    <div className={`sticky top-0 z-30 border-b px-4 py-2 text-xs font-bold ${online ? "border-black bg-bairro-amarelo text-black" : "border-black bg-black text-white"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <span>{online ? "Online" : "Offline - dados serão salvos no aparelho"}</span>
        <Link href="/pendencias" className="underline underline-offset-2">
          Pendências
        </Link>
      </div>
    </div>
  );
}
