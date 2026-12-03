import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { operational } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Who we are"
        intro="Placeholder institutional copy. CRB will supply and approve final content for this page during content mapping."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 grid md:grid-cols-3 gap-5">
        {operational.map((d) => (
          <div key={d.slug} className="rounded-3xl border border-line bg-white/40 p-7">
            <p className="eyebrow">How we work</p>
            <h2 className="font-display text-2xl mt-2">{d.name}</h2>
            <p className="mt-2 text-sm text-ink-2 leading-relaxed">{d.summary}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-5 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="font-display text-3xl">Team &amp; governance</h2>
          <p className="mt-3 text-ink-2 leading-relaxed">Team profiles, board and advisory members will be managed as a CMS collection with photos, roles and bios.</p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i}>
                <div className="aspect-square rounded-2xl bg-paper-2 grain" />
                <p className="text-sm mt-2 font-medium">Team member</p>
                <p className="text-xs text-muted">Role</p>
              </div>
            ))}
          </div>
        </div>
        <div id="contact" className="rounded-3xl bg-forest text-paper p-8">
          <h2 className="font-display text-3xl">Partner with us</h2>
          <p className="mt-2 text-paper/70 text-sm">Prototype form — not connected.</p>
          <form className="mt-6 space-y-3">
            {["Name", "Organisation", "Email"].map((f) => (
              <input key={f} placeholder={f} className="w-full rounded-xl bg-paper/10 px-4 py-3 text-sm placeholder:text-paper/50 outline-none focus:bg-paper/15" />
            ))}
            <textarea placeholder="How would you like to collaborate?" rows={4} className="w-full rounded-xl bg-paper/10 px-4 py-3 text-sm placeholder:text-paper/50 outline-none focus:bg-paper/15" />
            <button type="button" className="rounded-full bg-paper text-ink px-6 py-3 text-sm font-medium">Send enquiry</button>
          </form>
        </div>
      </section>
    </>
  );
}
