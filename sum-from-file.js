import { readFile } from "./services/util.service.js"

sumFromFile('data/numbers.txt')
    .then(sum => console.log('sum: ', sum))
    .catch(err => console.log('Cannot sum:', err))

function sumFromFile(path) {
    return readFile(path)
        .then(res => res.split(`\n`))
        .then(res => res.reduce((acc, num) => acc + +num, 0))
}
