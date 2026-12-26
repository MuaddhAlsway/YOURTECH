import { record, routeName } from '../metrics'
import { pagePath } from '../paths'
import { useLanguage } from '../language'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const site = 'https://yourtech-woad.vercel.app'
const arabicPages = {
  '/portfolio': { title: 'أعمالنا | يورتيك', description: 'تصفّح مشاريعنا حسب نوع الخدمة واكتشف تفاصيل كل مشروع.' },
  '/': { title: 'يورتيك | حلول رقمية وتطوير برمجيات', description: 'نبني مواقع وتطبيقات ومنتجات رقمية للشركات في السعودية.' },
  '/about': { title: 'من حنّا | يورتيك', description: 'تعرّف على فريق يورتيك في الرياض وشغلنا في التصميم والتقنية.' },
  '/services': { title: 'خدماتنا | يورتيك', description: 'اكتشف خدماتنا في تطوير المواقع والتصميم والتجارة الإلكترونية والبرمجيات.' },
  '/contact': { title: 'تواصل معنا | يورتيك', description: 'علّمنا عن مشروعك وخلّنا نبدأ سوا.' },
  '/privacy-policy': { title: 'سياسة الخصوصية | يورتيك', description: 'كيف نجمع معلوماتك ونستخدمها ونحميها.' },
  '/terms': { title: 'الشروط والأحكام | يورتيك', description: 'شروط استخدام موقع يورتيك والتعامل معنا.' },
}
const pages = {
  '/portfolio': { title: 'Our work | YOURTECH', description: 'Explore our work by service and see individual projects.' },
  '/privacy-policy': { title: 'Privacy Policy | YOURTECH', description: 'How we use and protect your information.' },
  '/terms': { title: 'Terms & Conditions | YOURTECH', description: 'Terms of use for YOURTECH.' },
  '/': { title: 'YOURTECH | Digital Solutions & Software Development', description: 'YOURTECH builds digital products, websites, applications, and technology solutions for businesses in Saudi Arabia.' },
  '/about': { title: 'About YOURTECH | Digital Innovation & Technology', description: 'Discover YOURTECH, a Riyadh-based studio focused on digital innovation, product development, design, and technology.' },
  '/services': { title: 'Our Services | Web Development, UI/UX & Digital Solutions | YOURTECH', description: 'Explore YOURTECH services including website development, web applications, UI/UX design, e-commerce and custom applications.' },
  '/contact': { title: 'Contact YOURTECH | Start Your Digital Project', description: 'Contact YOURTECH to discuss your website, application, digital product, or technology project.' },
}

function setMeta(attribute, value, content) {
  let element = document.head.querySelector(`meta[${attribute}="${value}"]`)
  if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, value); document.head.appendChild(element) }
  element.setAttribute('content', content)
}

export default function RouteSEO() {
  const arabic = useLanguage() === 'ar'
  const { pathname: route } = useLocation()
  const pathname = pagePath(route).toLowerCase().replace(/\/+$/, '') || '/'
  useEffect(() => {
    const page = arabic ? arabicPages[pathname] || { title: '404 | الصفحة مو موجودة | يورتيك', description: 'ما لقينا الصفحة اللي طلبتها.' } : pages[pathname] || { title: '404 | Page Not Found | YOURTECH', description: 'The requested YOURTECH page could not be found.' }
    const url = site + route
    record('page_view', routeName(route))
    document.title = page.title
    setMeta('property', 'og:locale', arabic ? 'ar_SA' : 'en_US')
    setMeta('name', 'description', page.description)
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = url
    let schema = document.getElementById('yourtech-route-schema')
    if (!schema) { schema = document.createElement('script'); schema.id = 'yourtech-route-schema'; schema.type = 'application/ld+json'; document.head.appendChild(schema) }
    schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': pathname === '/services' ? 'ProfessionalService' : 'Organization', name: 'YOURTECH', url: site, description: page.description, logo: `${site}/yourtech-mark.svg`, areaServed: 'Saudi Arabia' })
  }, [pathname, arabic, route])
  return null
}
