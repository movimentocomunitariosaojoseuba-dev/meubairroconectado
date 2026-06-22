"use client";

import type React from "react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { saveOfflineMorador } from "@/lib/offline-db";
import type { MoradorInput } from "@/types/morador";
import { demandaCategorias } from "@/utils/constants";
import { cleanPhone, formatBrazilianPhone, isValidBrazilianMobile, makeWhatsappLink } from "@/utils/phone";

type Bairro = { id: string; nome: string };
type Agente = { id: string; nome: string };
type Configuracao = {
  linkGrupoWhatsapp?: string | null;
  mensagemConviteGrupo?: string | null;
  bairroPadraoId?: string | null;
  agentePadraoId?: string | null;
};

type Bootstrap = {
  bairros: Bairro[];
  agentes: Agente[];
  configuracao: Configuracao | null;
};

const emptyBootstrap: Bootstrap = { bairros: [], agentes: [], configuracao: null };

export function MoradorForm() {
  const router = useRouter();
  const [bootstrap, setBootstrap] = useState<Bootstrap>(emptyBootstrap);
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState<{ id?: string; whatsappLimpo: string; autorizaGrupo: boolean } | null>(null);
  const [form, setForm] = useState<MoradorInput>({
    nomeCompleto: "",
    whatsappDigitado: "",
    whatsappLimpo: "",
    bairroId: "",
    ruaReferencia: "",
    autorizaGrupo: true,
    demandaPrincipal: "",
    observacao: "",
    agenteId: ""
  });

  useEffect(() => {
    fetch("/api/bootstrap")
      .then((response) => response.json())
      .then((data: Bootstrap) => {
        setBootstrap(data);
        setForm((current) => ({
          ...current,
          bairroId: current.bairroId || data.configuracao?.bairroPadraoId || data.bairros[0]?.id || "",
          agenteId: current.agenteId || data.configuracao?.agentePadraoId || data.agentes[0]?.id || "",
          demandaPrincipal: current.demandaPrincipal || demandaCategorias[0]
        }));
      })
      .catch(() => setMessage("Não foi possível carregar bairros agora. Tente novamente ou use offline."));
  }, []);

  const phoneValid = useMemo(() => isValidBrazilianMobile(form.whatsappLimpo), [form.whatsappLimpo]);

  function update<K extends keyof MoradorInput>(key: K, value: MoradorInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updatePhone(value: string) {
    const cleaned = cleanPhone(value);
    setForm((current) => ({
      ...current,
      whatsappDigitado: formatBrazilianPhone(cleaned),
      whatsappLimpo: cleaned
    }));
  }

  function validate() {
    if (!form.nomeCompleto.trim()) return "Informe o nome completo.";
    if (!phoneValid) return "Informe um WhatsApp válido com DDD.";
    if (!form.bairroId) return "Escolha o bairro.";
    if (!form.ruaReferencia.trim()) return "Informe rua ou referência.";
    if (!form.demandaPrincipal) return "Escolha a demanda principal.";
    return "";
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = validate();
    if (error) {
      setMessage(error);
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      if (!navigator.onLine) {
        const record = await saveOfflineMorador(form);
        setSaved({ id: record.id, whatsappLimpo: record.whatsappLimpo, autorizaGrupo: record.autorizaGrupo });
        setMessage("Cadastro salvo no aparelho. Quando a internet voltar, sincronize.");
        return;
      }

      const response = await fetch("/api/moradores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 409) throw new Error("Atenção: este WhatsApp já existe neste bairro.");
        throw new Error(data.message ?? "Não foi possível salvar agora.");
      }

      setSaved({ id: data.morador.id, whatsappLimpo: data.morador.whatsappLimpo, autorizaGrupo: data.morador.autorizaGrupo });
      setMessage("Cadastro salvo com sucesso.");
    } catch (error) {
      try {
        const record = await saveOfflineMorador(form);
        setSaved({ id: record.id, whatsappLimpo: record.whatsappLimpo, autorizaGrupo: record.autorizaGrupo });
        setMessage(`${error instanceof Error ? error.message : "Falha online"}. Salvei no aparelho para sincronizar depois.`);
      } catch {
        setMessage(error instanceof Error ? error.message : "Não foi possível salvar.");
      }
    } finally {
      setSaving(false);
    }
  }

  const inviteMessage = `${bootstrap.configuracao?.mensagemConviteGrupo ?? ""}\n\n${bootstrap.configuracao?.linkGrupoWhatsapp ?? ""}`;
  const inviteLink = form.autorizaGrupo && phoneValid && bootstrap.configuracao?.linkGrupoWhatsapp
    ? makeWhatsappLink(form.whatsappLimpo, inviteMessage)
    : "";

  if (saved) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border-2 border-black bg-bairro-amarelo p-4">
          <h2 className="text-xl font-black">Cadastro salvo</h2>
          <p className="mt-2 text-sm font-semibold">{message}</p>
        </div>
        {saved.autorizaGrupo && inviteLink ? (
          <a href={inviteLink} target="_blank" className="block rounded-lg border-2 border-black bg-black p-4 text-center text-base font-black text-white">
            Enviar convite do grupo
          </a>
        ) : (
          <div className="rounded-lg border-2 border-black bg-bairro-cinza p-4 text-sm font-bold">
            Este morador não autorizou entrada ou convite para grupo.
          </div>
        )}
        <button type="button" onClick={() => window.location.reload()} className="w-full rounded-lg border-2 border-black bg-white p-4 font-black">
          Novo cadastro
        </button>
        <button type="button" onClick={() => router.push("/moradores")} className="w-full rounded-lg border-2 border-black bg-white p-4 font-black">
          Ver moradores
        </button>
        <button type="button" onClick={() => router.push("/")} className="w-full rounded-lg border-2 border-black bg-white p-4 font-black">
          Voltar para início
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStep(item)}
            className={`rounded-lg border-2 border-black p-3 text-sm font-black ${step === item ? "bg-bairro-amarelo" : "bg-white"}`}
          >
            Etapa {item}
          </button>
        ))}
      </div>

      {step === 1 ? (
        <section className="space-y-3 rounded-lg border-2 border-black p-4">
          <Field label="Nome completo">
            <input value={form.nomeCompleto} onChange={(event) => update("nomeCompleto", event.target.value)} className="field" placeholder="Nome do morador" />
          </Field>
          <Field label="WhatsApp com DDD">
            <input value={form.whatsappDigitado} onChange={(event) => updatePhone(event.target.value)} className="field" inputMode="tel" placeholder="(21) 99999-9999" />
            <p className={`mt-1 text-xs font-bold ${phoneValid ? "text-black" : "text-red-700"}`}>
              {form.whatsappLimpo ? (phoneValid ? "Telefone válido" : "Revise o telefone") : "Digite DDD + número"}
            </p>
          </Field>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="space-y-3 rounded-lg border-2 border-black p-4">
          <Field label="Bairro">
            <select value={form.bairroId} onChange={(event) => update("bairroId", event.target.value)} className="field">
              {bootstrap.bairros.map((bairro) => (
                <option key={bairro.id} value={bairro.id}>{bairro.nome}</option>
              ))}
            </select>
          </Field>
          <Field label="Rua ou referência">
            <input value={form.ruaReferencia} onChange={(event) => update("ruaReferencia", event.target.value)} className="field" placeholder="Rua, ponto de referência ou comunidade" />
          </Field>
          <Field label="Agente responsável">
            <select value={form.agenteId} onChange={(event) => update("agenteId", event.target.value)} className="field">
              <option value="">Não informar agora</option>
              {bootstrap.agentes.map((agente) => (
                <option key={agente.id} value={agente.id}>{agente.nome}</option>
              ))}
            </select>
          </Field>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="space-y-3 rounded-lg border-2 border-black p-4">
          <Field label="Autoriza entrar no grupo?">
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => update("autorizaGrupo", true)} className={`rounded-lg border-2 border-black p-4 font-black ${form.autorizaGrupo ? "bg-bairro-amarelo" : "bg-white"}`}>Sim</button>
              <button type="button" onClick={() => update("autorizaGrupo", false)} className={`rounded-lg border-2 border-black p-4 font-black ${!form.autorizaGrupo ? "bg-bairro-amarelo" : "bg-white"}`}>Não</button>
            </div>
          </Field>
          <Field label="Demanda principal">
            <select value={form.demandaPrincipal} onChange={(event) => update("demandaPrincipal", event.target.value)} className="field">
              {demandaCategorias.map((categoria) => (
                <option key={categoria} value={categoria}>{categoria}</option>
              ))}
            </select>
          </Field>
          <Field label="Observação">
            <textarea value={form.observacao} onChange={(event) => update("observacao", event.target.value)} className="field min-h-24" placeholder="Algo importante sobre a visita" />
          </Field>
        </section>
      ) : null}

      {message ? <p className="rounded-lg border-2 border-black bg-bairro-cinza p-3 text-sm font-bold">{message}</p> : null}

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setStep(Math.max(1, step - 1))} className="rounded-lg border-2 border-black bg-white p-4 font-black">
          Voltar
        </button>
        {step < 3 ? (
          <button type="button" onClick={() => setStep(Math.min(3, step + 1))} className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 font-black">
            Próximo
          </button>
        ) : (
          <button disabled={saving} className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 font-black disabled:opacity-60">
            {saving ? "Salvando..." : "Salvar morador"}
          </button>
        )}
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-black">{label}</span>
      {children}
    </label>
  );
}
