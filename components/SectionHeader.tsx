type SectionHeaderProps = {
  title: string;
  description: string;
};

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div>
      <h2 className="text-xl font-black text-black">{title}</h2>
      <p className="mt-1 text-sm font-medium leading-6 text-bairro-texto">{description}</p>
    </div>
  );
}
