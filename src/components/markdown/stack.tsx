import { Badge } from '@/components/ui/badge';

type StackProps = {
  label: string;
  // comma-separated: next-mdx-remote strips JS expressions from MDX, so an array cannot be passed
  items: string;
};

export default function Stack({ label, items }: StackProps) {
  return (
    <div className="my-5 flex flex-wrap items-center gap-1.5">
      <span className="mr-1 font-bold">{label}:</span>
      {items.split(',').map((item) => (
        <Badge key={item} variant="outline" className="border border-border px-2 py-1">
          {item.trim()}
        </Badge>
      ))}
    </div>
  );
}
