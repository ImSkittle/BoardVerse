import { ArrowRight, ArrowUpRight, Users, Sparkles } from 'lucide-react'
import GameTile from '../components/GameTile'
import { unoVariants } from '../data/games'

type Props = { onNavigate: (page: string) => void }

export default function HomePage({ onNavigate }: Props) {
  return (
    <main>
      <section className="hero page-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT GAME NIGHT STARTS HERE</div>
          <h1>Good games.<br /><span>Great company.</span></h1>
          <p className="hero-description">A growing library of games to enjoy with your favourite people. Pick a game, bring your friends, and make a night of it.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => onNavigate('library')}>Explore the library <ArrowRight size={17} /></button>
            <span className="hero-note"><Users size={16} /> Made for playing together</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract colourful playing cards">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="hero-card hero-card-back"><span>✳</span></div>
          <div className="hero-card hero-card-mid"><span>7</span><small>UNO</small></div>
          <div className="hero-card hero-card-front"><span>↗</span><small>PLAY</small></div>
          <div className="visual-caption"><span className="caption-dot" /> THE TABLE IS YOURS</div>
        </div>
      </section>

      <section className="featured-section page-wrap">
        <div className="section-heading">
          <div><div className="eyebrow">START WITH A CLASSIC</div><h2>Featured collection</h2></div>
          <button className="text-link" onClick={() => onNavigate('library')}>View all games <ArrowUpRight size={16} /></button>
        </div>
        <button className="collection-banner" onClick={() => onNavigate('uno')}>
          <div className="uno-brand-mark">UNO</div>
          <div className="collection-copy"><span className="collection-kicker">THE FIRST COLLECTION</span><h3>One game.<br />Many ways to play.</h3><p>Meet the UNO collection — from the original classic to wild new twists.</p><span className="collection-link">Explore UNO <ArrowRight size={16} /></span></div>
          <div className="banner-cards"><span className="banner-card banner-red">7</span><span className="banner-card banner-blue">↻</span><span className="banner-card banner-yellow">+2</span></div>
        </button>
        <div className="mini-grid">
          {unoVariants.slice(0, 3).map((game) => <GameTile key={game.id} title={game.name} subtitle={game.tagline} label={game.badge} accent={game.accent} compact onClick={() => onNavigate(`uno/${game.id}`)} />)}
        </div>
      </section>

      <section className="coming-section page-wrap">
        <div className="coming-icon"><Sparkles size={22} /></div>
        <div><span className="eyebrow">THE COLLECTION WILL GROW</span><h2>More games, more memories.</h2><p>UNO is just the beginning. Other board games will have their own home here.</p></div>
        <span className="coming-tag">COMING IN FUTURE PHASES</span>
      </section>
    </main>
  )
}