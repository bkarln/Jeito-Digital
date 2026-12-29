import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const source = resolve('.output/public/nao-encontrada/index.html')
const fallback = resolve('.output/public/404/index.html')
const target = resolve('.output/public/404.html')

if (existsSync(source)) {
  copyFileSync(source, target)
} else if (existsSync(fallback)) {
  copyFileSync(fallback, target)
} else {
  console.error('Não foi possível gravar 404.html: página de erro não encontrada.')
  process.exit(1)
}
