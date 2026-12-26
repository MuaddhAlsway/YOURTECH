import { record, routeName } from '../metrics'
import { useLocation, Link } from 'react-router-dom'
import { useLanguage } from '../language'
import { localizedPath } from '../paths'

export default function LocalizedLink({ to, onClick, ...props }) {
  const language = useLanguage()
  const { pathname } = useLocation()
  const focusForm = to === '/contact' && pathname.endsWith('/contact')
  return <Link onClick={event => {
    onClick?.(event)
    if (event.defaultPrevented) return
    if (to.split('?')[0] === '/contact') record('contact_click', routeName(pathname))
    if (!focusForm) return
    const field = document.getElementById('project-name')
    if (!field || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    field.focus({preventScroll:true})
    field.scrollIntoView({ block: 'center' })
  }} {...props} to={localizedPath(language, to)} />
}
