import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import GameTile from '../components/GameTile'
import { unoVariants } from '../data/games'

type Props = { onNavigate: (page: string) => void }

export default function UnoPage({ onNavigate }: Props) {
  return (
    <main className="page-wrap inner-page">
      <button className="back-link" onClick={() => onNavigate('library')}><ArrowLeft size={15} /> Game library</button>
      <section className="uno-intro">
        <div className="uno-large-mark">UNO</div>
        <div><div className="eyebrow">BOARDVERSE COLLECTION 001</div><h1>The UNO collection<span>.</span></h1><p>Same table, different twists. Choose your version and get ready to play.</p></div>
      </section>
      <div className="section-heading variant-heading"><div><div className="eyebrow">CHOOSE YOUR DECK</div><h2>Four ways to play</h2></div><span className="group-count">04 VARIANTS</span></div>
      <div className="game-grid">{unoVariants.map((game) => <GameTile key={game.id} title={game.name} subtitle={game.tagline} label={game.badge} accent={game.accent} onClick={() => onNavigate(`uno/${game.id}`)} />)}</div>
      <div className="notice-strip"><span>i</span><p>Game information is available now. Playable local and online modes are planned for later phases.</p></div>
    </main>
  )
}