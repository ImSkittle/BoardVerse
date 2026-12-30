import { ArrowLeft, ArrowRight, Check, Users, Info } from 'lucide-react'
import { unoVariants } from '../data/games'

type Props = { id: string; onNavigate: (page: string) => void }

export default function VariantPage({ id, onNavigate }: Props) {
  const game = unoVariants.find((item) => item.id === id) ?? unoVariants[0]
  return (
    <main className="page-wrap inner-page">
      <button className="back-link" onClick={() => onNavigate('uno')}><ArrowLeft size={15} /> UNO collection</button>
      <section className={`variant-hero ${game.accent}`}>
        <div className="variant-hero-copy"><div className="eyebrow">UNO COLLECTION / {game.badge.toUpperCase()}</div><h1>{game.name}<span>.</span></h1><p>{game.description}</p><div className="variant-meta"><span><Users size={16} /> {game.players}</span><span className="meta-divider" /> <span>Card game</span></div></div>
        <div className="variant-card-art"><div className="variant-card-shadow" /><div className="variant-card"><span>{game.id === 'flip' ? '↕' : game.id === 'all-wild' ? '✳' : game.id === 'no-mercy' ? '×' : '7'}</span><small>UNO</small></div></div>
      </section>
      <div className="variant-details">
        <section className="rules-preview"><div className="eyebrow">WHAT MAKES IT DIFFERENT</div><h2>Get to know the game.</h2><ul>{game.features.map((feature) => <li key={feature}><span><Check size={15} /></span>{feature}</li>)}</ul></section>
        <aside className="play-panel"><div className="play-panel-icon"><Info size={20} /></div><span className="eyebrow">COMING IN A LATER PHASE</span><h3>Ready when the table is.</h3><p>The game engine is not available yet. We’ll build and test the rules before enabling play.</p><button className="disabled-play" disabled>Play game <ArrowRight size={16} /></button><button className="panel-back" onClick={() => onNavigate('uno')}>Explore other UNO versions</button></aside>
      </div>
    </main>
  )
}