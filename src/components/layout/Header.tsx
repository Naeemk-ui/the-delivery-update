"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Departments", href: "/categories" },
  { name: "For stores", href: "/for-stores" },
  { name: "For drivers", href: "/for-drivers" },
  { name: "How it works", href: "/how-it-works" },
  { name: "Help", href: "/contact-us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  const navLinks = links.map(link => (
    <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}
      onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold hover:bg-white/10 aria-[current=page]:underline">{link.name}</Link>
  ));
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-secondary text-white">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-1 px-3 sm:gap-3 sm:px-8">
        <Link href="/" aria-label="The Delivery home" onClick={() => setOpen(false)} className="inline-flex shrink-0 items-center gap-2 font-bold tracking-tight">
          <Image alt="" src="/icon.svg" width={30} height={30} unoptimized /><span className="text-lg sm:text-xl">The Delivery</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">{navLinks}</nav>
        <div className="flex items-center gap-2">
          <a href="https://shop.thedelivery.co.za/" className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-[#ffaf66] px-3 sm:px-4 text-sm font-bold text-secondary hover:bg-[#ffbf84]">Shop now</a>
          <button ref={toggle} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="inline-grid size-11 place-items-center rounded-lg lg:hidden">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile" className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-white/20 bg-secondary px-4 pb-4 lg:hidden">
        {navLinks}<Link href="/#apps" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center px-3 font-semibold">Download the apps</Link>
      </nav>}
    </header>
  );
}
