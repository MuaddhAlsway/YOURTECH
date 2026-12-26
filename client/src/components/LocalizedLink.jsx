import { Link } from 'react-router-dom'
import { useLanguage } from '../language'
import { localizedPath } from '../paths'

export default function LocalizedLink({ to, ...props }) {
  const language = useLanguage()
  return <Link {...props} to={localizedPath(language, to)} />
}
