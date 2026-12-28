import { expect, test } from 'vitest'
import { moveCursor } from './keyboard'

const move = (cursor: Parameters<typeof moveCursor>[0], key: string) => moveCursor(cursor, key, 4, 5)

test('the first arrow only shows the selection at the start', () => {
  for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']) {
    expect(move(null, key)).toEqual({ player: 0, row: 0 })
  }
})

test('arrows move between players and counters', () => {
  expect(move({ player: 1, row: 2 }, 'ArrowRight')).toEqual({ player: 2, row: 2 })
  expect(move({ player: 1, row: 2 }, 'ArrowLeft')).toEqual({ player: 0, row: 2 })
  expect(move({ player: 1, row: 2 }, 'ArrowDown')).toEqual({ player: 1, row: 3 })
  expect(move({ player: 1, row: 2 }, 'ArrowUp')).toEqual({ player: 1, row: 1 })
})

test('arrows wrap around at the edges', () => {
  expect(move({ player: 3, row: 4 }, 'ArrowRight')).toEqual({ player: 0, row: 4 })
  expect(move({ player: 0, row: 0 }, 'ArrowLeft')).toEqual({ player: 3, row: 0 })
  expect(move({ player: 3, row: 4 }, 'ArrowDown')).toEqual({ player: 3, row: 0 })
  expect(move({ player: 0, row: 0 }, 'ArrowUp')).toEqual({ player: 0, row: 4 })
})

test('other keys do not move', () => {
  expect(move({ player: 1, row: 2 }, 'a')).toBe(null)
  expect(move(null, 'Enter')).toBe(null)
})
