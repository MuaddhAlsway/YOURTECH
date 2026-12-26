export function localizedPath(language, path) {
  return path.startsWith('/') ? '/' + language + (path === '/' ? '' : path) : path
}

export function pagePath(pathname) {
  return pathname.replace(/^\/(ar|en)(?=\/|$)/, '') || '/'
}
