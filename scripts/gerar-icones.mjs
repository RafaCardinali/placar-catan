// Gera os ícones do app a partir de um desenho próprio: uma ilha de sete hexágonos.
import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const cores = ['#F8CFA0', '#F2B8B5', '#FBFBF8', '#B5CFEF', '#BBDDB8', '#F8CFA0', '#FBFBF8']
function ilha(raio) {
  const passo = raio * Math.sqrt(3) * 1.06
  const centros = [[0, 0], ...[0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i
    return [Math.cos(a) * passo, Math.sin(a) * passo]
  })]
  return centros.map(([x, y], n) => {
    const pontos = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6
      return `${(256 + x + Math.cos(a) * raio).toFixed(1)},${(256 + y + Math.sin(a) * raio).toFixed(1)}`
    })
    return `<polygon points="${pontos.join(' ')}" fill="${cores[n]}"/>`
  }).join('')
}
const svg = (raio, canto) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${canto}" fill="#5E8F92"/>${ilha(raio)}</svg>`

writeFileSync('public/icone.svg', svg(78, 96))
const png = (s, lado, nome) => sharp(Buffer.from(s)).resize(lado, lado).png().toFile(`public/${nome}`)
await Promise.all([
  png(svg(78, 96), 192, 'icone-192.png'),
  png(svg(78, 96), 512, 'icone-512.png'),
  png(svg(62, 0), 512, 'icone-adaptavel-512.png'),
  png(svg(72, 0), 180, 'apple-touch-icon.png'),
])
