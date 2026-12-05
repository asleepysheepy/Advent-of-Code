import { describe, expect, it } from 'bun:test'
import { day04 } from '@/day04'

describe('Advent 2025 - Day 04', () => {
  const mockData = [
    '..@@.@@@@.',
    '@@@.@.@.@@',
    '@@@@@.@.@@',
    '@.@@@@..@.',
    '@@.@@@@.@@',
    '.@@@@@@@.@',
    '.@.@.@.@@@',
    '@.@@@.@@@@',
    '.@@@@@@@@.',
    '@.@.@@@.@.',
  ]

  describe('Part One', () => {
    it('should return the number of accesible paper rolls', async () => {
      const result = await day04.partOne(mockData)
      expect(result).toBe(13)
    })
  })

  describe('Part Two', () => {
    it('should return the number of accessible paper rolls with removal', async () => {
      const result = await day04.partTwo(mockData)
      expect(result).toBe(43)
    })
  })
})
