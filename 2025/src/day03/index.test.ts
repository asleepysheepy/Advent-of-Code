import { describe, expect, it } from 'bun:test'
import { day03 } from '@/day03'

describe('Advent 2025 - Day 03', () => {
  const mockData = [
    '987654321111111',
    '811111111111119',
    '234234234234278',
    '818181911112111',
  ]

  describe('Part One', () => {
    it('should return the sum of the largest 2 digit numbers made from each line', async () => {
      const result = await day03.partOne(mockData)
      expect(result).toBe(357)
    })
  })

  describe('Part Two', () => {
    it('should return the sum of the largest 12 digit numbers made from each line', async () => {
      const result = await day03.partTwo(mockData)
      expect(result).toBe(3121910778619)
    })
  })
})
