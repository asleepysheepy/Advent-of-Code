async function loadDataFromFile() {
  const file = Bun.file('src/day03/input.txt')
  const fileData = (await file.text()).trim()
  return fileData.split('\n')
}

function findMax(numberBank: number[], digits: number) {
  let answer = 0

  let workingBank = numberBank
  for (let i = -digits + 1; i < 1; i++) {
    const offset = i === 0 ? undefined : i
    const digit = Math.max(...workingBank.slice(0, offset))
    answer = answer * 10 + digit
    workingBank = workingBank.slice(workingBank.indexOf(digit) + 1)
  }

  return answer
}

async function partOne(input?: string[]) {
  const data = input ? input : await loadDataFromFile()
  let totalSum = 0

  for (const line of data) {
    const numArray = [...line].map((i) => Number(i))
    totalSum += findMax(numArray, 2)
  }

  return totalSum
}

async function partTwo(input?: string[]) {
  const data = input ? input : await loadDataFromFile()
  let totalSum = 0

  for (const line of data) {
    const numArray = [...line].map((i) => Number(i))
    totalSum += findMax(numArray, 12)
  }

  return totalSum
}

export const day03 = { name: 'Lobby', partOne, partTwo }
