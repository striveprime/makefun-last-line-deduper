const { readdirSync, readFileSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')
const source = process.env.MAKEFUN_INPUT_DIR ?? '/input'
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
const name = readdirSync(source).find(item => item.endsWith('.in'))
const destination = join(target, name.slice(0, -3) + '.out')
const bytes = readFileSync(join(source, name), 'latin1')
const retained = new Set()
let end = bytes.length - Number(bytes.endsWith('\n'))
while (end >= 0) {
  const start = end === 0 ? 0 : bytes.lastIndexOf('\n', end - 1) + 1
  retained.add(bytes.slice(start, end))
  end = start - 1
}
const result = [...retained].reverse().join('\n')
writeFileSync(destination, result + '\n', 'latin1')
