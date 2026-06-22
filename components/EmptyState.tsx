type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-lg border-2 border-dashed border-black bg-bairro-cinza p-4">
      <h3 className="font-black text-black">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-bairro-texto">{description}</p>
    </div>
  );
}
