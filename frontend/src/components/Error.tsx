interface ErrorDisplayProps {
  title: string;
  description: string;
}

export function ErrorDisplay({ title, description }: ErrorDisplayProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="rounded-md bg-destructive/15 p-4 text-destructive">
        <p className="font-medium">{title}</p>
        <p className="text-sm mt-1">{description}</p>
      </div>
    </div>
  );
}
