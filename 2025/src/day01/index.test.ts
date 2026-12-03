import { describe, expect, it } from 'bun:test'
import { day01 } from '@/day01'

describe('Advent 2025 - Day 01', () => {
  const mockData = [
    'L68',
    'L30',
    'R48',
    'L5',
    'R60',
    'L55',
    'L1',
    'L99',
    'R14',
    'L82',
  ]

  describe('Part One', () => {
    it('should return the number of times the dial stops on zero', async () => {
      const result = await day01.partOne(mockData)
      expect(result).toBe(3)
    })
  })

  describe('Part Two', () => {
    it('should return the number of times the dial stops on or passes zero', async () => {
      const result = await day01.partTwo(mockData)
      expect(result).toBe(6)
    })
  })
})
