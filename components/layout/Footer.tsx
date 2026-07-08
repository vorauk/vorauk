import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/lib/data/nav";
import { ShieldCheckIcon } from "@/components/graphics/IconSet";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="container-section py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <div className="relative h-20 w-64">
              <Image
                src="/images/vora-logo.png"
                alt="VORA"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-200">
              The UK&apos;s specialist vape collection, reverse logistics and
              compliance partner. Nationwide coverage across England,
              Scotland, Wales and Northern Ireland.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-green-400">
              <ShieldCheckIcon className="h-5 w-5" />
              <span>Fully licensed & compliant nationwide</span>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </p>
            <ul className="mt-4 space-y-3">
              {footerNav.services.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-navy-200 transition-colors hover:text-green-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Industries
            </p>
            <ul className="mt-4 space-y-3">
              {footerNav.industries.items.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-navy-200 transition-colors hover:text-green-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </p>
            <ul className="mt-4 space-y-3">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-navy-200 transition-colors hover:text-green-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-navy-300">
            &copy; {new Date().getFullYear()} VORA Collections Ltd. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            {footerNav.resources.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-navy-300 transition-colors hover:text-green-400"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
