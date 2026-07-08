"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { primaryNav } from "@/lib/data/nav";
import { isNavGroup } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import {
  ChevronDownIcon,
  MenuIcon,
  CloseIcon,
} from "@/components/graphics/IconSet";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-navy-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-section flex h-20 items-center justify-between md:h-32">
        <Link href="/" className="relative block h-14 w-48 flex-none md:h-24 md:w-72">
          <Image
            src="/images/vora-logo.png"
            alt="VORA"
            fill
            priority
            className="object-contain object-left"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((entry) => (
            <li
              key={entry.label}
              className="relative"
              onMouseEnter={() => isNavGroup(entry) && setOpenGroup(entry.label)}
              onMouseLeave={() => isNavGroup(entry) && setOpenGroup(null)}
            >
              <Link
                href={entry.href}
                className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-navy-100 transition-colors hover:text-white"
              >
                {entry.label}
                {isNavGroup(entry) && (
                  <ChevronDownIcon
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      openGroup === entry.label && "rotate-180",
                    )}
                  />
                )}
              </Link>

              <AnimatePresence>
                {isNavGroup(entry) && openGroup === entry.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full mt-2 w-[26rem] -translate-x-1/2 rounded-2xl border border-white/10 bg-navy-900/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {entry.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="rounded-xl p-3 transition-colors hover:bg-white/5"
                        >
                          <p className="font-display text-sm font-semibold text-white">
                            {item.label}
                          </p>
                          {item.description && (
                            <p className="mt-1 text-xs leading-snug text-navy-200">
                              {item.description}
                            </p>
                          )}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button href="/contact" variant="primary" withArrow>
            Get a Quote
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-white lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <CloseIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-navy-950 lg:hidden"
          >
            <div className="container-section flex flex-col gap-2 py-6">
              {primaryNav.map((entry) => (
                <div key={entry.label}>
                  <Link
                    href={entry.href}
                    className="block py-2 font-display text-lg font-semibold text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {entry.label}
                  </Link>
                  {isNavGroup(entry) && (
                    <div className="ml-3 flex flex-col gap-1 border-l border-white/10 pl-4">
                      {entry.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="py-1.5 text-sm text-navy-100"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button
                href="/contact"
                variant="primary"
                withArrow
                className="mt-4 w-full"
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
