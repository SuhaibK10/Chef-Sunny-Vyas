"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="rule-double-b sticky top-0 z-40 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Phones: menu on the left, name in the middle-left, ON AIR on the right. Laptops: ON AIR + name, nav on the right. */}
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            className="-ml-2 p-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon />}
          </button>
          <Link href="/" onClick={close} className="flex shrink-0 items-center gap-2.5" aria-label="Brown Chef India, home">
            <span className="on-air hidden md:inline-flex" aria-hidden="true">
              ON AIR
            </span>
            <span className="font-display text-2xl leading-none font-extrabold">Brown Chef India</span>
          </Link>
        </div>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="font-bold transition-colors hover:text-chai">
              {n.label}
            </Link>
          ))}
        </nav>

        <span className="on-air md:hidden" aria-hidden="true">
          ON AIR
        </span>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="border-t border-ink px-4 pt-2 pb-5 md:hidden">
        <div className="flex flex-col">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} className="border-b border-rule py-3 font-display text-xl font-bold">
              {n.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
