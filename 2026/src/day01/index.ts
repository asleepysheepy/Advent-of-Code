async function loadDataFromFile() {
  const file = Bun.file('src/day01/input.txt')
  const fileData = await file.text()
  const data = fileData.split('\n').map((n) => Number(n))
  data.pop()
  return data
}

function getDataCounts(data: number[]) {
  const counts = new Map()
  for (const number of data) {
    counts.set(number, (counts.get(number) || 0) + 1)
  }

  return [...counts.entries()]
}

function multiply(data: number[]) {
  return data.reduce((acc, num) => acc * num, 1)
}

async function partOne(input?: number[]) {
  let data: number[]
  if (!input) {
    data = await loadDataFromFile()
  } else {
    data = input
  }

  const counts = getDataCounts(data)

  const threeHighest = counts
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([value]) => value)

  return multiply(threeHighest)
}

async function partTwo(input?: number[]) {
  let data: number[]
  if (!input) {
    data = await loadDataFromFile()
  } else {
    data = input
  }

  const counts = getDataCounts(data)

  const threeLowest = counts
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([value]) => value)

  return multiply(threeLowest)
}

export const day01 = { name: 'Dusty Shed', partOne, partTwo }
