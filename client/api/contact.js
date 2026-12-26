import { validateRequest } from '../src/data/request.js'

// No external delivery is configured. Never acknowledge a request we cannot deliver.
export default function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).json({accepted:false})
  if (Object.keys(validateRequest(req.body || {})).length) return res.status(400).json({accepted:false})
  return res.status(503).json({accepted:false})
}