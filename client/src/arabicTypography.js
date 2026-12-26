// Insert kashida at a joining pair near the middle of a word.
// Keep diacritics attached and never split the lam-alef ligature.
function stretch(word, count) {
  const letters = word.match(/\P{M}\p{M}*/gu) || []
  let best = -1
  for (let i = 1; i < letters.length; i++) {
    const left = letters[i - 1][0]
    const right = letters[i][0]
    if (!'ئبتثجحخسشصضطظعغفقكلمنهي'.includes(left) || right === 'ء') continue
    if (left === 'ل' && 'اأإآ'.includes(right)) continue
    if (best < 0 || Math.abs(letters.length - 2*i) < Math.abs(letters.length - 2*best)) best = i
  }
  if (best < 0) return word
  letters.splice(best, 0, 'ـ'.repeat(count))
  return letters.join('')
}

export function formatArabic(text, heading) {
  if (text.includes('ـ')) return text
  const words = [...text.matchAll(/(?:[ء-غف-ي]\p{M}*)+/gu)]
  const minimum = words.length > 4 ? 5 : 3
  let last = -3
  let position = 0
  return text.replace(/(?:[ء-غف-ي]\p{M}*)+/gu, word => {
    const i = position++
    const size = word.replace(/\p{M}/gu, '').length
    if (size < minimum || i - last < (words.length > 4 ? 3 : 2)) return word
    const result = stretch(word, heading ? 6 : 2)
    if (result !== word) last = i
    return result
  })
}

export function installArabicTypography(root) {
  function update(node) {
    if (!/[ء-ي]/.test(node.data)) return
    const parent = node.parentElement
    if (!parent || parent.closest('textarea,input,script,style,[contenteditable],[lang="en"]')) return
    const next = formatArabic(node.data, !!parent.closest('h1,h2,h3'))
    if (next !== node.data) node.data = next
  }

  function scan(node) {
    if (node.nodeType === Node.TEXT_NODE) return update(node)
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) update(walker.currentNode)
  }

  // Observe lazy sections and React text changes without replacing DOM elements.
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') update(record.target)
      else record.addedNodes.forEach(scan)
    }
  })
  observer.observe(root, { childList: true, characterData: true, subtree: true })
  scan(root)

  function copy(event) {
    if (event.target.closest('textarea,input,[contenteditable]')) return
    const text = window.getSelection()?.toString()
    if (!text?.includes('ـ') || !event.clipboardData) return
    event.clipboardData.setData('text/plain', text.replaceAll('ـ', ''))
    event.preventDefault()
  }
  root.addEventListener('copy', copy)
  return () => {
    observer.disconnect()
    root.removeEventListener('copy', copy)
  }
}
