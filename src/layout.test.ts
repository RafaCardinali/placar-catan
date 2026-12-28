import { expect, test } from 'vitest'
import { pickLayout } from './layout'

const device = { hasMouse: false, isSmall: false, isNarrow: false }
const tablet = device
const phone = { ...device, isSmall: true, isNarrow: true }
const phoneOnItsSide = { ...device, isSmall: true }
const computer = { ...device, hasMouse: true }
/** A laptop window that is wide but under 600 px tall. */
const shortWindow = { ...device, hasMouse: true, isSmall: true }
const narrowWindow = { ...device, hasMouse: true, isSmall: true, isNarrow: true }

test('automatic: the main pointer decides between computer and touch screens', () => {
  expect(pickLayout('auto', computer)).toBe('desktop')
  expect(pickLayout('auto', shortWindow)).toBe('desktop')
  expect(pickLayout('auto', narrowWindow)).toBe('phone')
  expect(pickLayout('auto', tablet)).toBe('tablet')
  expect(pickLayout('auto', phone)).toBe('phone')
  expect(pickLayout('auto', phoneOnItsSide)).toBe('phone')
})

test('a forced format wins, as long as it fits', () => {
  expect(pickLayout('tablet', computer)).toBe('tablet')
  expect(pickLayout('tablet', phone)).toBe('phone')
  expect(pickLayout('desktop', tablet)).toBe('desktop')
  expect(pickLayout('desktop', phone)).toBe('phone')
})
