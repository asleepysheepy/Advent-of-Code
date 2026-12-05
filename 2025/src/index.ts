import { day01 } from '@/day01'
import { day02 } from '@/day02'
import { day03 } from '@/day03'
import { day04 } from '@/day04'

console.log('')
console.log('*************************')
console.log('*  Advent of Code 2026  *')
console.log('*************************')
console.log('')

const days = [day01, day02, day03, day04]
for (const [index, day] of days.entries()) {
  const dayNumber = `${index + 1}`
  console.log(`Day ${dayNumber.padStart(2, '0')} - ${day.name}`)
  console.log(`  Part 1: ${await day.partOne()}`)
  console.log(`  Part 2: ${await day.partTwo()}`)
}
