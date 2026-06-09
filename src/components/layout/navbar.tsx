"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

const navLinks = [
  { href: "/use-cases", label: "Use Cases" },
  { href: "/apps", label: "Apps" },
  { href: "/pricing", label: "Pricing" },
  { href: "/features", label: "Features" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="section-container flex h-16 md:h-20 items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center outline-none focus:outline-none focus-visible:outline-none"
          aria-label="Cortex home"
          onClick={() => window.scrollTo({ top: 0, left: 0 })}
        >
          <Image
            src="/cortex_banner_white.png"
            alt="Cortex"
            width={2302}
            height={460}
            priority
            className="h-7 w-auto md:h-8"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition-colors duration-150 ghost-underline outline-none focus:outline-none focus-visible:outline-none",
                isActive(link.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="http://docs.cortex.eco"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150 ghost-underline outline-none focus:outline-none focus-visible:outline-none"
          >
            Docs
          </Link>
          <Link
            href="https://app.cortex.eco"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent transition-colors duration-150 ghost-underline ghost-underline-accent outline-none focus:outline-none focus-visible:outline-none"
          >
            Register Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-foreground outline-none focus:outline-none focus-visible:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden border-t border-border bg-background overflow-hidden transition-all duration-200",
          isOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="section-container py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-base transition-colors py-2 outline-none focus:outline-none focus-visible:outline-none",
                isActive(link.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="http://docs.cortex.eco"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-muted-foreground hover:text-foreground transition-colors py-2 outline-none focus:outline-none focus-visible:outline-none"
            onClick={() => setIsOpen(false)}
          >
            Docs
          </Link>
          <div className="pt-4 border-t border-border">
            <ButtonLink
              href="https://app.cortex.eco" target="_blank" rel="noopener noreferrer"
              variant="secondary"
              size="default"
              className="w-full justify-center"
              onClick={() => setIsOpen(false)}
            >
              Register Now
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
