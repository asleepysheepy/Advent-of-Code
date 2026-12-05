async function loadDataFromFile() {
  const file = Bun.file('src/day04/input.txt')
  const fileData = (await file.text()).trim()
  return fileData.split('\n')
}

const directions: [number, number][] = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
]
function findNeighbors(data: string[][], currentY: number, currentX: number) {
  let neighbors = 0

  for (const [offsetY, offsetX] of directions) {
    const testCell = data[currentY + offsetY]?.[currentX + offsetX]
    if (testCell && testCell === '@') {
      neighbors++
    }
  }
  return neighbors
}

async function partOne(input?: string[]) {
  const rawData = input ? input : await loadDataFromFile()
  const data = rawData.map((line) => [...line])

  let answer = 0

  for (const [y, line] of data.entries()) {
    for (const [x, char] of line.entries()) {
      if (char !== '@') {
        continue
      }

      const neighbors = findNeighbors(data, y, x)

      if (neighbors < 4) {
        answer++
      }
    }
  }

  return answer
}

async function partTwo(input?: string[]) {
  const rawData = input ? input : await loadDataFromFile()
  const data = rawData.map((line) => [...line])

  let answer = 0

  let cellsToRemove: number[][]
  do {
    cellsToRemove = []

    for (const [y, line] of data.entries()) {
      for (const [x, char] of line.entries()) {
        if (char !== '@') {
          continue
        }

        const neighbors = findNeighbors(data, y, x)

        if (neighbors < 4) {
          answer++
          cellsToRemove.push([y, x])
        }
      }
    }

    for (const [y, x] of cellsToRemove) {
      if (y !== undefined && x !== undefined) {
        data[y][x] = '.'
      }
    }
  } while (cellsToRemove.length > 0)

  return answer
}

export const day04 = { name: 'Printing Department', partOne, partTwo }
