import { readAndParseFile } from '../helpers.js'

const RANGE_MIN = 0
const RANGE_MAX = 99
const RANGE = 100
const STARTING_POINT = 50

function partOne(data) {
  let currentPosition = STARTING_POINT
  let numZeros = 0

  for (const entry of data) {
    // Get the direction and magnitude from the current entry
    const isLeft = entry.startsWith('L')
    let num = parseInt(entry.slice(1), 10)

    // If the number from the entry is > 99, resize to be between 0 and 99
    if (num > RANGE_MAX) {
      num = num % RANGE
    }

    // If going left, make the number negative
    const moveBy = isLeft ? num * -1 : num

    // Calculate new position
    const newPosition = currentPosition + moveBy

    if (newPosition >= RANGE_MIN && newPosition <= RANGE_MAX) {
    // If new position is in range accept as is
      currentPosition = newPosition
    } else if (newPosition < RANGE_MIN) {
      // If new position is below range add (subtract) it from RANGE to get new position
      currentPosition = RANGE + newPosition
    } else if (newPosition > RANGE_MAX) {
      // If new position is above range, subtract RANGE to get new position
      currentPosition = newPosition - RANGE
    }

    // if new current position is 0, add to zero count
    if (currentPosition === 0) {
      numZeros++
    }
  }

  return numZeros
}

function partTwo(data) {
  let currentPosition = STARTING_POINT
  let numZeros = 0

  for (const entry of data) {
    // Get the direction and magnitude from the current entry
    const isLeft = entry.startsWith('L')
    let num = parseInt(entry.slice(1), 10)

    // If the number from the entry is > 99, resize to be between 0 and 99
    if (num > RANGE_MAX) {
      // numZeros += Math.floor(num / RANGE)
      num = num % RANGE
    }

    // If going left, make the number negative
    const moveBy = isLeft ? num * -1 : num

    // Calculate new position
    const newPosition = currentPosition + moveBy

    if (newPosition >= RANGE_MIN && newPosition <= RANGE_MAX) {
      // If new position is in range accept as is
      currentPosition = newPosition

    } else if (newPosition < RANGE_MIN) {
      // If new position is below range add (subtract) it from RANGE to get new position
      currentPosition = RANGE + newPosition
      numZeros++
    } else if (newPosition > RANGE_MAX) {
      // If new position is above range, subtract RANGE to get new position
      currentPosition = newPosition - RANGE
      numZeros++
    }

    // if new current position is 0, add to zero count
    if (currentPosition === 0) {
      numZeros++
    }
  }

  return numZeros
}

const realData = readAndParseFile('./src/day1/input.txt')
const testData = [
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

console.log(`--- PART I ---\nTest: ${partOne(testData)}\nActual: ${partOne(realData)}`)
console.log(`--- PART I ---\nTest: ${partTwo(testData)}\nActual: ${partTwo(realData)}`)
