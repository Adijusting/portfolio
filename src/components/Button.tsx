import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary";

interface ButtonAsRouterLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
  variant?: Variant;
}

interface ButtonAsLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  external?: boolean;
  variant?: Variant;
}

interface ButtonAsButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  to?: undefined;
  href?: undefined;
  children: ReactNode;
  variant?: Variant;
}

type ButtonProps = ButtonAsRouterLink | ButtonAsLink | ButtonAsButton;

/** Pixel-retro button; renders a router <Link> when `to` is set, an <a> when `href` is set, else a <button>. */
const Button = forwardRef<HTMLElement, ButtonProps>(function Button(props, ref) {
  const { className, children, variant = "secondary", ...rest } = props;
  const cls = `btn btn-${variant} ${className ?? ""}`;

  if ("to" in rest && typeof rest.to === "string") {
    const { to, ...linkRest } = rest as ButtonAsRouterLink;
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} to={to} className={cls} {...linkRest}>
        {children}
      </Link>
    );
  }

  if ("href" in rest && typeof rest.href === "string") {
    const { href, external, ...anchorRest } = rest as ButtonAsLink;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...rest}>
      {children}
    </button>
  );
});

export default Button;
