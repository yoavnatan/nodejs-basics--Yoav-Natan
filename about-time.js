import ms from "ms"
import { readFile } from "./services/util.service.js"


getTimes()

function getTimes() {
    readFile('data/times.txt')
        .then(res => res.split(`\n`))
        .then(res => res.map(time => ms(+time, { long: true })))
        .then(res => console.log(res))
}