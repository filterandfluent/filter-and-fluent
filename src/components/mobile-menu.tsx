import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface MobileNavigationLink {
  label: string;
  to: string;
  hash?: string;
}

interface MobileMenuProps {
  links: MobileNavigationLink[];
  activeLabel?: string;
  desktopBreakpoint?: "md" | "xl";
}

export function MobileMenu({
  links,
  activeLabel,
  desktopBreakpoint = "xl",
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const mobileOnlyClass = desktopBreakpoint === "md" ? "md:hidden" : "xl:hidden";

  return (
    <div className={`relative ${mobileOnlyClass}`}>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        className="h-10 w-10 text-cream hover:bg-navy/70 hover:text-gold focus-visible:ring-gold"
      >
        {isOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
      </Button>

      {isOpen && (
        <div
          id={menuId}
          className={`absolute right-0 top-full z-50 mt-2 max-h-[min(70vh,32rem)] w-[min(20rem,calc(100vw-3rem))] overflow-y-auto rounded-md border border-gold/30 bg-navy-deep p-2 shadow-luxury ${mobileOnlyClass}`}
        >
          <ul className="space-y-1 text-sm font-medium">
            {links.map((link) => {
              const isActive = link.label === activeLabel;
              return (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    hash={link.hash}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded px-4 py-3 transition-colors hover:bg-navy/70 hover:text-gold ${
                      isActive ? "bg-navy/50 text-gold" : "text-cream/90"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}