import type { ReactNode } from "react";

/** Black frame + paper sheet that hosts the menubar, routed pages and footer. */
export default function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="page">
      {children}
    </div>
  );
}
