import Link from "next/link";
import { themes } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper/80 mt-24">
      <div className="mx-auto max-w-7xl px-5 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl text-paper">CRB</p>
          <p className="mt-3 text-sm leading-relaxed">
            Prototype of the institutional website. All projects, publications and figures shown are sample data.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-paper/50 mb-3">Our work</p>
          <ul className="space-y-2 text-sm">
            {themes.map((t) => (
              <li key={t.slug}><Link className="hover:text-paper" href={`/themes/${t.slug}`}>{t.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-paper/50 mb-3">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-paper" href="/strategy-2030">Strategy 2030</Link></li>
            <li><Link className="hover:text-paper" href="/impact-explorer">Impact Explorer</Link></li>
            <li><Link className="hover:text-paper" href="/value-chains">Value Chain Explorer</Link></li>
            <li><Link className="hover:text-paper" href="/knowledge-hub">Knowledge Hub</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-paper/50 mb-3">Stay informed</p>
          <form className="flex gap-2">
            <input type="email" placeholder="Email address" className="flex-1 min-w-0 rounded-full bg-paper/10 px-4 py-2 text-sm placeholder:text-paper/40 outline-none focus:bg-paper/15" />
            <button type="button" className="rounded-full bg-paper text-ink px-4 text-sm font-medium">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/50">
        Prototype by SM Solutions · Next.js · content managed via Payload CMS in production
      </div>
    </footer>
  );
}
