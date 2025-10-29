import { getRandomInt } from "./services/util.service.js"
import fs from 'fs'

function writeToFile(data) {
    return new Promise((resolve, reject) => {
        fs.writeFile('data/pics.txt', data, err => {
            if (err) reject(err)
            else resolve()
        })
    })
}

drawSquareToFile()

function drawSquareToFile() {
    const str = getSquare(getRandomInt(3, 50))
    writeToFile(str)
        .then(() => {
            setTimeout(drawSquareToFile, 200)
        })
}

function getSquare(size) {
    var str = '*'.repeat(size) + '\n'
    for (let i = 0; i < size; i++) {
        str += '*' + ' '.repeat(size - 2) + '*\n'
    }
    str += '*'.repeat(size) + '\n'
    console.log(str)
    return str
}