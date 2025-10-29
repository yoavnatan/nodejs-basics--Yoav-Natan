import http from 'http'
import https from 'https'
import fs from 'fs'

export function readJsonFile(path) {
    const str = fs.readFileSync(path, 'utf8')
    const json = JSON.parse(str)
    return json
}

export function writeJsonFile(path, json) {
    const data = JSON.stringify(json, null, 4)

    return new Promise((resolve, reject) => {
        fs.writeFile(path, data, err => {
            if (err) reject(err)
            else resolve()
        })
    })
}


export function download(url, fileName) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(fileName)
        https.get(url, content => {
            content.pipe(file)
            file.on('error', reject)
            file.on('finish', () => {
                file.close()
                resolve()
            })
        })
    })
}


export function httpGet(url) {
    const protocol = url.startsWith('https') ? https : http
    const options = {
        method: 'GET',
    }
    return new Promise((resolve, reject) => {
        const req = protocol.request(url, options, res => {
            let data = ''

            res.on('data', chunk => {
                data += chunk
            })

            res.on('end', () => {
                resolve(data)
            })
        })
        req.on('error', err => {
            reject(err)
        })
        req.end()
    })
}

export function readFile(path) {
    return new Promise((resolve, reject) =>
        fs.readFile(path, 'utf-8', (err, data) => {
            if (err) {
                return console.error('Error reading file:', err)
            }
            return resolve(data)
        })
    )

}

export function getRandomInt(min, max) {
    min = Math.ceil(min)
    max = Math.floor(max)
    return Math.floor(Math.random() * (max - min)) + min  // The maximum is exclusive and the minimum is inclusive
}


// function timeout() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('DONE')
//         }, 1000);
//     })

// }


// timeout(2000)
//     .then(res => {
//         console.log('res:', res)
//     })