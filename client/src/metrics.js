import { pagePath } from './paths'
const routes = new Set(['home','about','services','portfolio','contact','terms','privacy-policy'])
export function routeName(path) {
  const key = pagePath(path).slice(1).replace(/\/$/, '').toLowerCase() || 'home'
  return routes.has(key) ? key : '404'
}

// Emit fixed labels only. No URL, query, form values or network transmission.
export function record(action, page) {
  window.dispatchEvent(new CustomEvent('yourtech:journey', {detail:{action, page}}))
}