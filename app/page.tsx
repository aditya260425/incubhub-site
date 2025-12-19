import Link from "next/link";

const features = [
  {
    title: "Idea Lab",
    desc: "Capture, refine, and validate your ideas with guided prompts and AI support.",
  },
  {
    title: "Vision Roadmaps",
    desc: "Turn sparks into structured roadmaps that you can share with collaborators.",
  },
  {
    title: "Community Builder",
    desc: "Find people who care about what you care about and build together.",
  },
  {
    title: "Expert Guidance",
    desc: "Tap into mentors, templates, and curated resources as you grow.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-white to-lightBg">
      {/* Hero section */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-orangeBrand/10 text-orangeBrand text-xs font-semibold">
            Early-stage ideas welcome
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight">
            Where ideas grow, communities connect, and innovation thrives.
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            Plug and Play IncubHub is a digital incubator for people who want to
            turn fuzzy ideas into grounded projects alongside a supportive
            community.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/ai-consultant"
              className="px-6 py-3 rounded-xl bg-orangeBrand text-white font-semibold text-sm shadow-md hover:bg-purpleBrand transition-colors"
            >
              Start Your Idea
            </Link>
            <Link
              href="/communities"
              className="px-6 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 hover:border-tealBrand hover:text-tealBrand transition-colors"
            >
              Join a Community
            </Link>
          </div>
          <p className="text-xs text-slate-500">
            No pitch deck required. Just curiosity and a willingness to build.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -top-6 -right-4 w-24 h-24 rounded-3xl bg-tealBrand/20 blur-2xl" />
          <div className="absolute bottom-0 -left-6 w-24 h-24 rounded-3xl bg-purpleBrand/20 blur-2xl" />
          <div className="relative bg-white rounded-3xl shadow-xl p-6 space-y-4 border border-slate-100">
            <h3 className="font-heading font-semibold text-lg">
              Idea Snapshot
            </h3>
            <p className="text-sm text-slate-600">
              “A local hub where students and community organisers co-design
              micro‑projects that tackle real problems together.”
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2 py-1 rounded-full bg-orangeBrand/10 text-orangeBrand">
                Education
              </span>
              <span className="px-2 py-1 rounded-full bg-tealBrand/10 text-tealBrand">
                Community
              </span>
              <span className="px-2 py-1 rounded-full bg-purpleBrand/10 text-purpleBrand">
                Prototype-ready
              </span>
            </div>
            <div className="border-t pt-4 text-xs text-slate-500">
              AI Consultant suggests:
              <br />
              <span className="text-slate-700">
                3‑month pilot, 2 partner schools, 1 community showcase.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="font-heading font-bold text-2xl mb-4">
          Build with clarity, not alone.
        </h2>
        <p className="text-slate-600 text-sm mb-6 max-w-2xl">
          IncubHub combines structured tools, AI guidance, and human
          communities so your ideas don&apos;t get stuck in notebooks and side
          chats.
        </p>
        <div className="grid md:grid-cols-4 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <h3 className="font-heading font-semibold text-sm mb-2">
                {f.title}
              </h3>
              <p className="text-xs text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
