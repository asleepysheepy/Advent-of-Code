async function loadDataFromFile() {
  const file = Bun.file('src/day02/input.txt')
  const data = await file.text()
  return data
}

function parseData(dataString: string) {
  return dataString.split(',').map((range) => range.split('-'))
}

async function partOne(input?: string) {
  const data = parseData(input ? input : await loadDataFromFile())
  let invalidSum = 0

  data.forEach(([low, high]) => {
    for (let i = Number(low); i <= Number(high); i++) {
      const numString = `${i}`
      if (numString.length % 2 === 0) {
        const firstHalf = numString.substring(0, numString.length / 2)
        const secondHalf = numString.substring(numString.length / 2)
        if (firstHalf === secondHalf) {
          invalidSum += i
        }
      }
    }
  })

  return invalidSum
}

async function partTwo(input?: string) {
  const data = parseData(input ? input : await loadDataFromFile())
  let invalidSum = 0

  data.forEach(([low, high]) => {
    for (let i = Number(low); i <= Number(high); i++) {
      const numString = `${i}`

      for (let len = 1; len <= numString.length / 2; len++) {
        if (numString.length % len === 0) {
          const pattern = numString.substring(0, len)
          const reps = numString.length / len

          if (reps >= 2 && pattern.repeat(reps) === numString) {
            invalidSum += i
            break
          }
        }
      }
    }
  })

  return invalidSum
}

export const day02 = { name: 'Gift Shop', partOne, partTwo }
