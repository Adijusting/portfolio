interface ChipProps {
  children: string;
}

export default function Chip({ children }: ChipProps) {
  return <span className="chip">{children}</span>;
}
