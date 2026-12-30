import { Github } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand"><span className="footer-mark">b.</span><span>boardverse</span></div>
      <p>A little place for big game nights.</p>
      <span className="footer-note"><Github size={14} /> Built to grow, one game at a time.</span>
    </footer>
  )
}