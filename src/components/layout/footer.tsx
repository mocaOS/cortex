"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Twitter, Github } from "lucide-react";

const footerLinks: Record<
  "product" | "resources" | "company" | "legal",
  { href: string; label: string; external?: boolean }[]
> = {
  product: [
    { href: "/apps", label: "Apps" },
    { href: "/features", label: "Features" },
  ],
  resources: [
    { href: "https://docs.cortex.eco", label: "Documentation", external: true },
    { href: "https://github.com/mocaOS/cortex-app", label: "GitHub", external: true },
    { href: "https://cortexskills.org", label: "Cortex Skills", external: true },
    { href: "/compare/rag", label: "Cortex vs RAG" },
    { href: "/compare/vector-databases", label: "Cortex vs Vector DBs" },
    { href: "/compare/diy", label: "Cortex vs DIY" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "https://museumofcrypto.substack.com/", label: "Blog", external: true },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

const creativeLabLinks = [
  { href: "https://museumofcryptoart.com", label: "Our Creative Lab" },
  { href: "https://codex.decc0s.com", label: "Art DeCC0s" },
  { href: "https://vibe.museumofcryptoart.com", label: "Vibe Studio" },
];

const socialLinks = [
  { href: "https://twitter.com/museumofcrypto", label: "Twitter", icon: Twitter },
  { href: "https://github.com/mocaOS", label: "GitHub", icon: Github },
];

export function Footer() {
  const pathname = usePathname();

  // /ask is a full-viewport chat — a footer below it only adds a confusing
  // scroll beyond the conversation.
  if (pathname === "/ask") return null;

  return (
    <footer className="border-t border-border bg-background">
      <div className="section-container py-16 md:py-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center" aria-label="Cortex home">
              <Image
                src="/cortex_banner_white.png"
                alt="Cortex"
                width={2302}
                height={460}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
              The open-source institutional memory layer for AI agents. One
              process, one SQLite file, and an accountable knowledge graph any
              agent can read, write, and reason over.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-150"
                  aria-label={social.label}
                >
                  <social.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-foreground hover:text-accent transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-foreground hover:text-accent transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Creative Lab Column */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
              Our Creative Lab
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-foreground hover:text-accent transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-foreground hover:text-accent transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* About Our Creative Lab Section */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="max-w-md">
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                Built by MOCA
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <a
                  href="https://museumofcryptoart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent transition-colors duration-150"
                >
                  MOCA
                </a>{" "}
                is creating at the intersection of art and technology. We built Cortex
                for our archive and made it open source so you can use it with yours.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {creativeLabLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Cortex. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
