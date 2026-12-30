import { useMemo, useState } from 'react'
import { Search, ArrowUpRight } from 'lucide-react'
import GameTile from '../components/GameTile'
import { otherGames, unoVariants } from '../data/games'

type Props = { onNavigate: (page: string) => void }

export default function LibraryPage({ onNavigate }: Props) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => unoVariants.filter((g) => `${g.name} ${g.tagline}`.toLowerCase().includes(query.toLowerCase())), [query])
  return (
    <main className="page-wrap inner-page">
      <div className="eyebrow"><span className="eyebrow-line" /> THE BOARDVERSE SHELF</div>
      <div className="page-title-row"><div><h1>Game library<span>.</span></h1><p>Find your next favourite game.</p></div><div className="game-count"><strong>01</strong><span>COLLECTION<br />AVAILABLE</span></div></div>
      <label className="search-box"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search games in the UNO collection..." /><kbd>⌕</kbd></label>
      <section className="library-group">
        <div className="library-group-heading"><div className="library-icon">U</div><div><h2>UNO</h2><p>One familiar name, four different ways to play.</p></div><span className="group-count">04 VARIANTS</span></div>
        {filtered.length ? <div className="game-grid">{filtered.map((game) => <GameTile key={game.id} title={game.name} subtitle={game.tagline} label={game.badge} accent={game.accent} onClick={() => onNavigate(`uno/${game.id}`)} />)}</div> : <div className="empty-state">No UNO games match “{query}”. Try another search.</div>}
      </section>
      <section className="library-group future-group">
        <div className="library-group-heading"><div className="library-icon muted">✳</div><div><h2>Other board games</h2><p>A space reserved for the next collections.</p></div><span className="group-count">IN THE WORKS</span></div>
        <div className="future-card"><div className="future-symbol">＋</div><div><h3>{otherGames[0].name}</h3><p>{otherGames[0].description}</p></div><span className="future-label">COMING SOON</span></div>
      </section>
      <button className="back-link" onClick={() => onNavigate('home')}><ArrowUpRight size={15} /> Back to home</button>
    </main>
  )
}