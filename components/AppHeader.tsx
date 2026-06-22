export function AppHeader() {
  return (
    <header className="border-b-2 border-black bg-white px-4 py-4 md:px-6">
      <p className="text-xs font-black uppercase tracking-wide text-bairro-texto">
        Aplicativo comunitário
      </p>
      <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-2xl font-black text-black">Bairro Conectado IA</h1>
        <p className="text-sm font-semibold text-bairro-texto">Cadastro, demandas e grupo no celular</p>
      </div>
    </header>
  );
}
