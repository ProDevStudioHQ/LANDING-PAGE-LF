import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "@/components/ui/repeated-icons";
import { WhatsAppIcon } from "@/components/ui/icons";

// One button for the whole site. Server Component: all hover effects (lift,
// shine sweep, arrow slide) are CSS in globals.css (.btn*), so it ships no JS.
//
//   <Button href="/#contact">Get a free quote</Button>            → next/link
//   <Button href="https://wa.me/…" variant="whatsapp">WhatsApp</Button> → <a target=_blank>
//   <Button type="submit">Send</Button>                           → <button>

export type ButtonVariant = "primary" | "secondary" | "inverse" | "whatsapp";
export type ButtonSize = "sm" | "md" | "lg";

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the sliding arrow. Default: true for primary, false otherwise. */
  arrow?: boolean;
  /** Icon before the label (the WhatsApp variant adds its own). */
  icon?: ReactNode;
  block?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function buttonClasses({
  variant = "primary",
  size = "md",
  block = false,
  className = "",
}: Pick<Common, "variant" | "size" | "block" | "className"> = {}): string {
  return ["btn", `btn-${variant}`, size !== "md" && `btn-${size}`, block && "btn-block", className]
    .filter(Boolean)
    .join(" ");
}

export default function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", arrow, icon, block, className, children, ...rest } = props;
  const cls = buttonClasses({ variant, size, block, className });
  const showArrow = arrow ?? variant === "primary";
  const lead = variant === "whatsapp" ? (icon ?? <WhatsAppIcon className="w-5 h-5" />) : icon;
  const content = (
    <>
      {lead && <span aria-hidden="true" className="inline-flex">{lead}</span>}
      <span>{children}</span>
      {showArrow && <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...a } = rest as AsLink;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a
          href={href}
          className={cls}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...a}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...a}>
        {content}
      </Link>
    );
  }
  const { type = "button", ...b } = rest as AsButton;
  return (
    <button type={type} className={cls} {...b}>
      {content}
    </button>
  );
}
