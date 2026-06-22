type SummaryCardProps = {
  title: string;
  value: number;
  tone?: "default" | "green" | "yellow";
};

const toneClass = {
  default: "border-black bg-white",
  green: "border-black bg-bairro-amarelo",
  yellow: "border-black bg-bairro-cinza"
};

export function SummaryCard({ title, value, tone = "default" }: SummaryCardProps) {
  return (
    <article className={`rounded-lg border-2 p-4 ${toneClass[tone]}`}>
      <p className="text-sm font-black text-bairro-texto">{title}</p>
      <strong className="mt-2 block text-3xl font-black text-black">{value}</strong>
    </article>
  );
}
