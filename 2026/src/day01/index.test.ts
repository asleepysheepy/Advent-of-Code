import { describe, expect, it } from 'bun:test'
import { day01 } from '@/day01'

describe('Advent 2026 - Day 01', () => {
  const mockData = [
    57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
    43, 76,
  ]

  describe('Part One', () => {
    it('should return the product of the three most occurring numbers', async () => {
      const result = await day01.partOne(mockData)
      expect(result).toBe(186276)
    })
  })

  describe('Part Two', () => {
    it('should return the product of the three least occurring numbers', async () => {
      const result = await day01.partTwo(mockData)
      expect(result).toBe(193050)
    })
  })
})
