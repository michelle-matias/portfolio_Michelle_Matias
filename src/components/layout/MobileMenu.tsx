"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { IconButton } from "@/components/ui/IconButton";
import type { NavigationItem } from "@/lib/getNavigation";
import { NavigationLinks } from "./NavigationLinks";

type MobileMenuProps = {
  links: NavigationItem[];
  /** Text of the button. */
  label: string;
  navigationLabel: string;
  /** Shown below the links. */
  children?: ReactNode;
};

/**
 * Menu for screens too narrow for the full navigation. It closes on Escape,
 * after navigating, and when the visitor clicks or tabs out of it.
 */
export function MobileMenu({
  links,
  label,
  navigationLabel,
  children,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function closeAndRestoreFocus() {
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeAndRestoreFocus();
    }

    function closeWhenOutside(event: Event) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", closeWhenOutside);
    document.addEventListener("focusin", closeWhenOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", closeWhenOutside);
      document.removeEventListener("focusin", closeWhenOutside);
    };
  }, [isOpen]);

  return (
    <nav ref={containerRef} aria-label={navigationLabel} className="lg:hidden">
      <IconButton
        ref={buttonRef}
        icon={isOpen ? X : Menu}
        label={label}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      />
      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] enter overflow-y-auto border-b bg-canvas shadow-raised"
      >
        <NavigationLinks
          links={links}
          listClassName="page-container space-y-1 py-space-md"
          linkClassName="px-4 py-3 text-body-lg"
          onNavigate={closeAndRestoreFocus}
        />
        {children}
      </div>
    </nav>
  );
}
