"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // O app continua funcionando mesmo se o navegador bloquear o service worker.
      });
    }
  }, []);

  return null;
}
