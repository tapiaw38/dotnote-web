export function headerProblems() {
  const contents = (element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    const parts = [element, range].map((part) => part.getBoundingClientRect()).filter((box) => box.width)
    return parts.length ? { left: Math.min(...parts.map((box) => box.left)), right: Math.max(...parts.map((box) => box.right)) } : null
  }
  const boxes = [...document.querySelectorAll('header .brand, header nav > *')]
    .map((element) => ({ name: element.textContent.trim() || element.getAttribute('aria-label'), box: contents(element) }))
    .filter(({ box }) => box)
  return boxes.flatMap((first, index) => {
    const outside = first.box.left < 0 || first.box.right > innerWidth + 13 ? [`header: ${first.name} leaves the screen`] : []
    const overlaps = boxes.slice(index + 1)
      .filter((second) => first.box.right > second.box.left + 0.5 && second.box.right > first.box.left + 0.5)
      .map((second) => `header: ${first.name} overlaps ${second.name}`)
    return [...outside, ...overlaps]
  })
}

export function tableProblems() {
  const scrolling = [...document.querySelectorAll('.table-scroll')]
    .filter((table) => table.scrollWidth > table.clientWidth)
    .map((table) => `table: ${table.scrollWidth - table.clientWidth}px hidden to the right`)
  const split = [...document.querySelectorAll('.prose td code, .prose th code')]
    .filter((code) => !/\s/.test(code.textContent) && code.getClientRects().length > 1)
    .map((code) => `table: ${code.textContent} is split across lines`)
  return [...scrolling, ...split]
}

export function panelProblems() {
  const windows = '.palette, .paper, .pane, .git, .window, .board, .phone, .cloud'
  const problems = new Set()
  const outside = (inner, outer) => inner.left < outer.left - 1 || inner.right > outer.right + 1
  const hidden = (element) => {
    for (let node = element; node; node = node.parentElement) {
      const style = getComputedStyle(node)
      if (Number(style.opacity) === 0 || style.visibility === 'hidden' || style.display === 'none') return true
    }
    return false
  }
  for (const root of document.querySelectorAll('div.flow, div.demo, div.suggest, div.live, div.spec, div.sync, div.terminal, div.recovery')) {
    const panel = root.closest('.panel') ?? root.parentElement
    const edge = panel.getBoundingClientRect()
    for (const frame of root.querySelectorAll(windows)) {
      if (outside(frame.getBoundingClientRect(), edge)) problems.add(`${root.className}: .${frame.classList[0]} is wider than its panel`)
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    for (let text = walker.nextNode(); text; text = walker.nextNode()) {
      const element = text.parentElement
      if (!text.textContent.trim() || element.closest('textarea, .sr') || hidden(element)) continue
      const range = document.createRange()
      range.selectNodeContents(text)
      for (let node = element; node !== panel; node = node.parentElement) {
        const style = getComputedStyle(node)
        if (style.textOverflow === 'ellipsis' && style.overflowX !== 'visible') break
        if (!node.matches(windows) && style.overflowX === 'visible') continue
        if ([...range.getClientRects()].some((box) => outside(box, node.getBoundingClientRect()))) {
          problems.add(`${root.className}: "${text.textContent.trim()}" is cut off or outside .${node.classList[0]}`)
          break
        }
      }
    }
  }
  for (const packet of document.querySelectorAll('.wire .packet')) {
    const [dot, wire] = [packet, packet.parentElement].map((element) => element.getBoundingClientRect())
    const across = wire.width > wire.height ? dot.top + dot.height / 2 - wire.top - wire.height / 2 : dot.left + dot.width / 2 - wire.left - wire.width / 2
    if (Math.abs(across) > 2) problems.add(`${packet.closest('.stage').parentElement.className}: the moving dot is ${Math.round(across)}px off its line`)
  }
  for (const line of document.querySelectorAll('.suggest .code')) {
    const size = parseFloat(getComputedStyle(line).fontSize)
    if (size < 12) problems.add(`suggest: editor text is ${size.toFixed(1)}px`)
  }
  const textBox = (element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    return range.getBoundingClientRect()
  }
  for (const badge of document.querySelectorAll('.spec .state span')) {
    if (hidden(badge)) continue
    const box = badge.getBoundingClientRect()
    for (const name of document.querySelectorAll('.spec .name')) {
      const title = textBox(name)
      if (box.right > title.left && title.right > box.left) problems.add(`spec: ${badge.textContent} overlaps ${name.textContent}`)
    }
  }
  const rows = (element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    return [...range.getClientRects()].map((box) => `${Math.round(box.left)},${Math.round(box.width)}`).join(' ')
  }
  for (const ghost of document.querySelectorAll('.suggest .ghost')) {
    if (rows(ghost.firstChild) !== rows(ghost.querySelector('.done'))) problems.add(`suggest: accepted text does not cover "${ghost.firstChild.textContent}"`)
  }
  return [...problems]
}
