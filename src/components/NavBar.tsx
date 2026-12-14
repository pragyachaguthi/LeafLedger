import Background from '../assets/Background.png'

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white ">
        <div className="flex items-center gap-2">
            <img src={Background} alt="Logo" className="w-9 h-9 object-contain" />
            <span>LeafLedger</span>
        </div>

        <div>
            <ul className="flex gap-6">
                <li>Features</li>
                <li>Transactions</li>
                <li>Budget Planner</li>
                <li>Cashflow & Savings</li>
            </ul>
        </div>

        <div  className="flex gap-4">
            <button className="btn-secondary">Login</button>
            <button className="btn-primary">Open dashboard</button>
        </div>
    </nav>
  )
}


