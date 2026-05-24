import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type GetStartedButtonProps = {
  children?: ReactNode;
  className?: string;
  href: string;
};

export function GetStartedButton({ children = "Request a Demo", className = "", href }: GetStartedButtonProps) {
  const classes = ["button", "button-primary", "get-started-button", className].filter(Boolean).join(" ");

  return (
    <a className={classes} href={href}>
      <span className="get-started-label">{children}</span>
      <span className="get-started-action" aria-hidden="true">
        <ChevronRight size={18} strokeWidth={2} />
      </span>
    </a>
  );
}
