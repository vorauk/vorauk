import { DocumentIcon, DownloadIcon } from "@/components/graphics/IconSet";
import type { DownloadDoc } from "@/lib/data/downloads";

export function DownloadCard({ doc }: { doc: DownloadDoc }) {
  return (
    <a
      href={`/downloads/${doc.slug}.txt`}
      download
      className="group glass-card flex items-start gap-4 rounded-2xl p-5"
    >
      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-white/5 text-green-400">
        <DocumentIcon className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <p className="font-display text-sm font-semibold text-white">
          {doc.title}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-navy-200">
          {doc.description}
        </p>
        <p className="mt-2 text-[11px] uppercase tracking-wide text-navy-400">
          Sample document &middot; {doc.size}
        </p>
      </div>
      <DownloadIcon className="h-5 w-5 flex-none text-navy-300 transition-colors group-hover:text-green-400" />
    </a>
  );
}
