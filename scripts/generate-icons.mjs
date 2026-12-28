// Builds the app icons from an original drawing: an island of seven hexagons.
import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const colors = ['#F8CFA0', '#F2B8B5', '#FBFBF8', '#B5CFEF', '#BBDDB8', '#F8CFA0', '#FBFBF8']
function island(radius) {
  const step = radius * Math.sqrt(3) * 1.06
  const centers = [[0, 0], ...[0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i
    return [Math.cos(a) * step, Math.sin(a) * step]
  })]
  return centers.map(([x, y], n) => {
    const points = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6
      return `${(256 + x + Math.cos(a) * radius).toFixed(1)},${(256 + y + Math.sin(a) * radius).toFixed(1)}`
    })
    return `<polygon points="${points.join(' ')}" fill="${colors[n]}"/>`
  }).join('')
}
const svg = (radius, corner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${corner}" fill="#5E8F92"/>${island(radius)}</svg>`

writeFileSync('public/icon.svg', svg(78, 96))
const png = (source, size, name) => sharp(Buffer.from(source)).resize(size, size).png().toFile(`public/${name}`)
await Promise.all([
  png(svg(78, 96), 192, 'icon-192.png'),
  png(svg(78, 96), 512, 'icon-512.png'),
  png(svg(62, 0), 512, 'icon-maskable-512.png'),
  png(svg(72, 0), 180, 'apple-touch-icon.png'),
])
