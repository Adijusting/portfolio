import type { ReactNode } from "react";

interface WindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Render the title as a real heading when the card is page content. */
  titleAs?: "h2" | "h3" | "h4";
}

/** Dark panel card: pixel mono header strip + body. */
export default function Window({ title, children, className, bodyClassName, titleAs }: WindowProps) {
  const Title = titleAs ?? "div";

  return (
    <div className={`card ${className ?? ""}`}>
      <Title className="card-header">{title}</Title>
      <div className={`card-body ${bodyClassName ?? ""}`}>{children}</div>
    </div>
  );
}
