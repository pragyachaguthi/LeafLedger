
const features = [
  {
    icon: "▤",
    title: "Expense & income tracker",
    description:
      "Log expenses or paychecks in seconds and search or filter your full monthly ledger by type.",
    link: "Open tracker",
    href: "#transactions",
  },
  {
    icon: "◉",
    title: "Budget category planner",
    description:
      "Allocate your monthly income across spending envelopes and adjust limits as your month evolves.",
    link: "Plan categories",
    href: "#budget",
  },
  {
    icon: "♧",
    title: "Savings & cashflow",
    description:
      "Compare six months of income versus spending and watch your emergency and travel goals grow.",
    link: "View cashflow",
    href: "#cashflow",
  },
];

export default function Features() {
  return (
    <section className="bg-[#F1F4F2] px-6 md:px-8 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-text">
            Everything you need for your monthly routine
          </h2>

          <p className="text-sm text-muted mt-2 max-w-xl">
            Jump straight into any workspace view to log spending,
            tune limits, or review savings progress.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-surface border border-border rounded-xl p-5"
            >
              <div className="w-9 h-9 bg-background rounded-lg flex items-center justify-center text-primary text-xl mb-3">
                {feature.icon}
              </div>

              <h3 className="text-base font-semibold text-text">
                {feature.title}
              </h3>

              <p className="text-sm text-muted leading-relaxed mt-2">
                {feature.description}
              </p>

              <div className="border-t border-border mt-4 pt-3">
                <a
                  href={feature.href}
                  className="text-sm font-medium text-primary hover:text-secondary transition-colors"
                >
                  {feature.link} →
                </a>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
