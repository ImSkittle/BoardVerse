import { ArrowUpRight, Gamepad2, Menu, X } from 'lucide-react'
import { useState } from 'react'

type Props = { page: string; onNavigate: (page: string) => void }

export default function Header({ page, onNavigate }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const go = (target: string) => { onNavigate(target); setMenuOpen(false) }

  return (
    <header className="site-header">
      <button className="brand" onClick={() => go('home')} aria-label="BoardVerse home">
        <span className="brand-mark"><Gamepad2 size={21} strokeWidth={2.2} /></span>
        <span>boardverse</span>
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
        <button className={page === 'home' ? 'nav-link active' : 'nav-link'} onClick={() => go('home')}>Home</button>
        <button className={page !== 'home' ? 'nav-link active' : 'nav-link'} onClick={() => go('library')}>Game library</button>
      </nav>
      <div className="header-right">
        <span className="status-dot" /> <span className="header-status">Your game shelf</span>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        <button className="header-cta" onClick={() => go('library')}>Explore games <ArrowUpRight size={15} /></button>
      </div>
    </header>
  )
}