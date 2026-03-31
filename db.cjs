const JSON5 = require('json5')
const fs = require('fs')

module.exports = () => JSON5.parse(fs.readFileSync('./db.json5', 'utf-8'))