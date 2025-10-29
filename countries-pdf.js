import fs from 'fs'
import PDFDocument from 'pdfkit-table'

import { readJsonFile } from "./services/util.service.js"


const countries = readJsonFile('data/countries.json').sort((a, b) => a.name.common.localeCompare(b.name.common))

let doc = new PDFDocument({ margin: 30, size: 'A4' })

doc.pipe(fs.createWriteStream('./countries.pdf'))

createPdf(doc)
    .then(() => doc.end())

function createPdf() {
    const table = {
        title: 'Countries',
        headers: ['Name', 'Capital', 'Population'],
        rows: countries.map(country => {
            return [country.name.common, country.capital, country.population]
        }),
    }
    return doc.table(table, { columnsSize: [200, 100, 100] })
}
