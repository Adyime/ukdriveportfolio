"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navbarContent } from "./content";
import { accentPalettes, ukdriveTheme } from "./theme";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const riderAccent = accentPalettes.rider;

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur supports-[backdrop-filter]:bg-white/80"
      style={{
        borderColor: ukdriveTheme.colors.border,
        backgroundColor: "rgba(255,255,255,0.92)",
      }}
    >
      <div className={ukdriveTheme.layout.container}>
        <div className="flex items-center justify-between h-16 gap-4">
          <Link
            href="#hero"
            className="flex items-center gap-2"
            onClick={closeMenu}
          >
            <span
              className="inline-flex items-center justify-center overflow-hidden bg-white border rounded-full h-9 w-9"
              style={{ borderColor: riderAccent.softBorder }}
            >
              <Image
                src="/assets/uk.PNG"
                alt="UKDrive logo"
                width={70}
                height={30}
                className="object-contain h-7 w-7"
                priority
              />
            </span>
          </Link>

          <nav className="items-center hidden gap-1 md:flex">
            {navbarContent.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 hover:bg-[#FFF0E8] hover:text-[#C2410C]"
                style={{ color: ukdriveTheme.colors.textBody }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              asChild
              className="h-10 px-5 text-sm font-semibold transition-colors duration-200 rounded-full hover:brightness-105"
              style={{ backgroundColor: riderAccent.solid, color: "#FFFFFF" }}
            >
              <Link href={navbarContent.primaryCta.href}>
                {navbarContent.primaryCta.label}
              </Link>
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center w-10 h-10 border rounded-full md:hidden"
            style={{
              borderColor: riderAccent.softBorder,
              backgroundColor: riderAccent.soft,
              color: riderAccent.softText,
            }}
            onClick={() => setMobileOpen((current) => !current)}
            aria-expanded={mobileOpen}
            aria-controls="ukdrive-mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-4 rounded-full bg-current transition-transform duration-200",
                  mobileOpen ? "top-1.5 rotate-45" : "top-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1.5 h-0.5 w-4 rounded-full bg-current transition-opacity duration-200",
                  mobileOpen ? "opacity-0" : "opacity-100"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-4 rounded-full bg-current transition-transform duration-200",
                  mobileOpen ? "top-1.5 -rotate-45" : "top-3"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="ukdrive-mobile-menu"
          className="px-4 py-4 border-t md:hidden"
          style={{
            borderColor: ukdriveTheme.colors.border,
            backgroundColor: ukdriveTheme.colors.canvas,
          }}
        >
          <div className="flex flex-col w-full max-w-6xl gap-2 mx-auto">
            {navbarContent.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-[#FFF0E8] hover:text-[#C2410C]"
                style={{ color: ukdriveTheme.colors.textBody }}
              >
                {item.label}
              </Link>
            ))}
            <Button
              asChild
              className="px-5 mt-2 text-sm font-semibold transition-colors duration-200 rounded-full h-11 hover:brightness-105"
              style={{ backgroundColor: riderAccent.solid, color: "#FFFFFF" }}
            >
              <Link href={navbarContent.primaryCta.href} onClick={closeMenu}>
                {navbarContent.primaryCta.label}
              </Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
