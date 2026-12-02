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

type countsStore = [number, number][]
function sortData(
  data: countsStore,
  sortFn: (a: countsStore[0], b: countsStore[0]) => number,
) {
  return data
    .toSorted(sortFn)
    .slice(0, 3)
    .map(([value]) => value)
}

function multiply(data: number[]) {
  return data.reduce((acc, num) => acc * num, 1)
}

async function partOne(input?: number[]) {
  const data = input ? input : await loadDataFromFile()
  const counts = getDataCounts(data)

  const threeHighest = sortData(counts, (a, b) => b[1] - a[1])

  return multiply(threeHighest)
}

async function partTwo(input?: number[]) {
  const data = input ? input : await loadDataFromFile()
  const counts = getDataCounts(data)

  const threeLowest = sortData(counts, (a, b) => a[1] - b[1])

  return multiply(threeLowest)
}

export const day01 = { name: 'Dusty Shed', partOne, partTwo }
