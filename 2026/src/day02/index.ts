async function loadDataFromFile() {
  const file = Bun.file('src/day02/input.txt')
  const data = await file.text()
  return data.trim()
}

const ROBOT_PATH = 'roygbv'

function traverse(instructions: string | string[]) {
  let distanceTravelled = 0
  let currentPotision = 0

  for (const waypoint of instructions) {
    do {
      distanceTravelled++
      currentPotision++

      if (currentPotision >= ROBOT_PATH.length) {
        currentPotision = 0
      }
    } while (ROBOT_PATH[currentPotision] !== waypoint)
  }

  return distanceTravelled
}

async function partOne(input?: string) {
  const data = input ? input : await loadDataFromFile()

  return traverse(data)
}

async function partTwo(input?: string) {
  const data = input ? input : await loadDataFromFile()
  const dataArray = [...data] as ('r' | 'o' | 'y' | 'g' | 'b' | 'v')[]

  const pathWeights = { r: 6, v: 5, b: 4, g: 3, y: 2, o: 1 }

  const sortedData = dataArray.toSorted(
    (a, b) => pathWeights[b] - pathWeights[a],
  )

  return traverse(sortedData)
}

export const day02 = { name: 'Fulminating Farmland', partOne, partTwo }
