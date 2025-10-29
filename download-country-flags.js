import fs from 'fs'
import { readJsonFile, download } from "./services/util.service.js"


const downloadDir = './flags'
if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir)

downloadCountryFlags()

function downloadCountryFlags() {
    const countries = getCountries()
    console.log('Countries:', countries.map(c => c.name))
    downloadFlags(countries)
        .then(() => {
            console.log('Your flags are ready')
        })
}

function getCountries() {

    // TODO: get the countries from the JSON file with utilService.readJsonFile
    // sort by population (descending)
    // return the top 5
    const countries = readJsonFile('data/countries.json').sort((a, b) => b.population - a.population).slice(0, 5)

    return countries
}

function downloadFlags(countries) {
    const prms = countries.map(country => {
        return download(
            country.flags.png,
            `flags/${country.name.common}.PNG`
        )
    })
    return Promise.all(prms)
}