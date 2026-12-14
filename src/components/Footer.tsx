
const navLinks = [
  { name: "Dashboard", href: "#dashboard" },
  { name: "Transactions", href: "#transactions" },
  { name: "Budget planner", href: "#budget" },
  { name: "Cashflow & savings", href: "#cashflow" },
];

export default function Footer() {
  return (
    <footer className="bg-background  px-6 md:px-8 py-4">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 ">

          {/* Brand */}
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">
            LeafLedger 
            </h2>
            <p className="text-xs">
              . Personal Budget & Expense Workspace
            </p>
          </div>

          {/* Navigation */}
          <nav>
            <ul className="flex flex-wrap justify-center gap-5 md:gap-7">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm "
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

        </div>

       

      </div>
    </footer>
  );
}
