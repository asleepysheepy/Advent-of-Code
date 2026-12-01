import { day01 } from '@/day01'
import type { Day } from '@/lib/day'

function printDay(day: Day) {
  console.log(`Day 01 - ${day.name}`)
  console.log(`  Part 1: ${day.partOne()}`)
  console.log(`  Part 2: ${day.partTwo()}`)
}

console.log('')
console.log('*************************')
console.log('*  Advent of Code 2026  *')
console.log('*************************')
console.log('')

printDay(day01)
console.log('')
printDay(day01)
