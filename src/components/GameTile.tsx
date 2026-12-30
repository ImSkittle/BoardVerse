import { ArrowUpRight } from 'lucide-react'

type Props = {
  title: string
  subtitle: string
  label: string
  accent: string
  onClick: () => void
  compact?: boolean
}

export default function GameTile({ title, subtitle, label, accent, onClick, compact = false }: Props) {
  return (
    <button className={`game-tile ${accent} ${compact ? 'compact' : ''}`} onClick={onClick}>
      <div className="tile-top"><span className="tile-label">{label}</span><span className="tile-arrow"><ArrowUpRight size={17} /></span></div>
      <div className="tile-art" aria-hidden="true">
        <span className="card-back card-back-one" />
        <span className="card-back card-back-two" />
        <span className="card-front"><span className="card-symbol">{title.includes('Flip') ? '↕' : title.includes('All Wild') ? '✳' : title.includes('Mercy') ? '×' : 'UNO'}</span></span>
      </div>
      <div className="tile-bottom"><div><h3>{title}</h3><p>{subtitle}</p></div><span className="tile-open">Open <ArrowUpRight size={14} /></span></div>
    </button>
  )
}