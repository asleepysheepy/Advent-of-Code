import fs from 'node:fs'

export function readAndParseFile(filePath) {
  return fs.readFileSync(filePath).toString().split('\n')
}
