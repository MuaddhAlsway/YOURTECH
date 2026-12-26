import { useLanguage } from '../language'
import { Link } from 'react-router-dom'
import '../styles/NotFound.css'

export default function NotFound() {
  const arabic = useLanguage() === 'ar'
  return <main className="not-found"><div className="not-found__top"><span>{arabic ? "يورتيك / خطأ" : "YOURTECH® / ERROR"}</span><span>{arabic ? "404 / الصفحة مو موجودة" : "404 / PAGE NOT FOUND"}</span></div><div className="not-found__content"><p>{arabic ? "شكلنا ضيّعنا الطريق" : "THE SIGNAL GOT LOST"}</p><h1>404<span>.</span></h1><h2>{arabic ? "شكل الصفحة" : "This page moved"}<br /><em>{arabic ? "غيّرت مكانها." : "somewhere else."}</em></h2><Link to="/">{arabic ? "ارجع للرئيسية" : "Return to the homepage"} <b>↗</b></Link></div><div className="not-found__footer"><span>{arabic ? "الرياض / السعودية" : "RIYADH / SAUDI ARABIA"}</span><span>{arabic ? "نبني اللي جاي." : "BUILDING WHAT COMES NEXT."}</span></div></main>
}
