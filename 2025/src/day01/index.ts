const RANGE_MIN = 0
const RANGE_MAX = 99
const RANGE = 100
const STARTING_POINT = 50

async function loadDataFromFile() {
  const file = Bun.file('src/day01/input.txt')
  const fileData = await file.text()
  const data = fileData.split('\n')
  data.pop()
  return data
}

async function partOne(input?: string[]) {
  const data = input ? input : await loadDataFromFile()

  let currentPosition = STARTING_POINT
  let countZeros = 0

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
      countZeros++
    }
  }

  return countZeros
}

async function partTwo(input?: string[]) {
  const data = input ? input : await loadDataFromFile()

  let currentPosition = STARTING_POINT
  let countZeros = 0

  for (const entry of data) {
    // Get the direction and magnitude from the current entry
    const isLeft = entry.startsWith('L')
    let num = parseInt(entry.slice(1), 10)

    // If the number from the entry is > 99, resize to be between 0 and 99
    if (num > RANGE_MAX) {
      countZeros += Math.floor(num / RANGE)
      num = num % RANGE
    }

    // If going left, make the number negative
    const moveBy = isLeft ? num * -1 : num

    // Calculate new position
    const newPosition = currentPosition + moveBy

    if (newPosition >= RANGE_MIN && newPosition <= RANGE_MAX) {
      // If new position is in range accept as is
      currentPosition = newPosition

      // if new current position is 0, add to zero count
      if (currentPosition === 0) {
        countZeros++
      }
    } else if (newPosition < RANGE_MIN) {
      // If new position is below range add (subtract) it from RANGE to get new position
      if (currentPosition !== 0) {
        countZeros++
      }
      currentPosition = RANGE + newPosition
    } else if (newPosition > RANGE_MAX) {
      // If new position is above range, subtract RANGE to get new position
      if (currentPosition !== 0) {
        countZeros++
      }
      currentPosition = newPosition - RANGE
    }
  }

  return countZeros
}

export const day01 = { name: 'Secret Entrance', partOne, partTwo }
