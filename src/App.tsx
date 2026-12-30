import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import LibraryPage from './pages/LibraryPage'
import UnoPage from './pages/UnoPage'
import VariantPage from './pages/VariantPage'

function getPage() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '')
  if (path === 'library') return 'library'
  if (path === 'uno') return 'uno'
  if (path.startsWith('uno/')) return path
  return 'home'
}

export default function App() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const onPop = () => setPage(getPage())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (target: string) => {
    const path = target === 'home' ? '/' : `/${target}`
    window.history.pushState({}, '', path)
    setPage(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const active = page.startsWith('uno/') ? 'uno' : page
  return <><Header page={active} onNavigate={navigate} />{page === 'home' ? <HomePage onNavigate={navigate} /> : page === 'library' ? <LibraryPage onNavigate={navigate} /> : page === 'uno' ? <UnoPage onNavigate={navigate} /> : page.startsWith('uno/') ? <VariantPage id={page.split('/')[1]} onNavigate={navigate} /> : <HomePage onNavigate={navigate} />}<Footer /></>
}