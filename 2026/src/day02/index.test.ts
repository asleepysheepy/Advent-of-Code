import { describe, expect, it } from 'bun:test'
import { day02 } from '@/day02'

describe('Advent 2026 - Day 02', () => {
  describe('Part One', () => {
    it('should return the distance traveled with obbvb as the instructions', async () => {
      const result = await day02.partOne('obbvb')
      expect(result).toBe(16)
    })

    it('should return the distance traveled with roygbv as the instructions', async () => {
      const result = await day02.partOne('roygbv')
      expect(result).toBe(11)
    })

    it('should return the distance traveled with vbgyor as the instructions', async () => {
      const result = await day02.partOne('vbgyor')
      expect(result).toBe(30)
    })

    it('should return the distance traveled with vvvvvv as the instructions', async () => {
      const result = await day02.partOne('vvvvvv')
      expect(result).toBe(35)
    })
  })

  describe('Part Two', () => {
    it('should return the distance traveled with rybryb as the instructions', async () => {
      const result = await day02.partTwo('rybryb')
      expect(result).toBe(32)
    })

    it('should return the distance traveled with vrvbvg as the instructions', async () => {
      const result = await day02.partTwo('vrvbvg')
      expect(result).toBe(33)
    })

    it('should return the distance traveled with groovyyoyo as the instructions', async () => {
      const result = await day02.partTwo('groovyyoyo')
      expect(result).toBe(55)
    })

    it('should return the distance traveled with roygbvroygbvroygbv as the instructions', async () => {
      const result = await day02.partTwo('roygbvroygbvroygbv')
      expect(result).toBe(103)
    })
  })
})
