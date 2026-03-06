const RESET = '\x1b[0m'
const RAINBOW = [
  '\x1b[91m', // red
  '\x1b[93m', // yellow
  '\x1b[92m', // green
  '\x1b[96m', // cyan
  '\x1b[94m', // blue
  '\x1b[95m' // magenta
]

/** Determines whether to use color in terminal output. */
export function shouldUseColor(): boolean {
  return Boolean(process.stdout.isTTY)
}

/** Applies rainbow colors to each character of a string. */
export function rainbowize(text: string, useColor: boolean): string {
  if (!useColor) return text
  return text
    .split('')
    .map((char, i) => {
      if (char === ' ' || char === '\n') return char
      return `${RAINBOW[i % RAINBOW.length]}${char}${RESET}`
    })
    .join('')
}

/** Wraps text to a specified width, breaking on word boundaries. */
export function wrapText(text: string, width: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let currentLine = ''

  for (const word of words) {
    if (currentLine.length === 0) {
      currentLine = word
    } else if (currentLine.length + 1 + word.length <= width) {
      currentLine += ` ${word}`
    } else {
      lines.push(currentLine)
      currentLine = word
    }
  }

  if (currentLine.length > 0) {
    lines.push(currentLine)
  }

  return lines.length > 0 ? lines : ['']
}

export function cowsay(
  message: string,
  useColor: boolean,
  wrap: boolean,
  wrapWidth: number
): string {
  const lines = wrap ? wrapText(message, wrapWidth) : [message]
  const maxLen = Math.max(...lines.map((l: string) => l.length))
  const top = '_'.repeat(maxLen + 2)
  const bottom = '-'.repeat(maxLen + 2)

  let bubble: string
  if (lines.length === 1) {
    bubble = `< ${lines[0].padEnd(maxLen)} >`
  } else {
    const middle = lines.map((line: string, i: number) => {
      const padded = line.padEnd(maxLen)
      if (i === 0) return `/ ${padded} \\`
      if (i === lines.length - 1) return `\\ ${padded} /`
      return `| ${padded} |`
    })
    bubble = middle.join('\n')
  }

  const cow = ` ${top}
${bubble}
 ${bottom}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`
  return rainbowize(cow, useColor)
}
