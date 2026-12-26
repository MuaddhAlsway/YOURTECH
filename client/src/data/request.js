import { services } from './services.js'

export const extras = [
  {id:'consultation',ar:'أحتاج استشارة',en:'I need a consultation'},
  {id:'new-site',ar:'أبي موقع جديد',en:'Build a new website'},
  {id:'improve',ar:'أبي أطوّر موقعي',en:'Improve my current website'}
]

export function validateRequest(data) {
  const invalid = {}
  const valid = (value, max) => typeof value === 'string' && value.trim() && value.length <= max
  if (!valid(data.name,100)) invalid.name = true
  if (!valid(data.email,254) || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(data.email)) invalid.email = true
  if (![...services,...extras].some(s => s.id === data.service)) invalid.service = true
  if (!valid(data.message,4000)) invalid.message = true
  return invalid
}