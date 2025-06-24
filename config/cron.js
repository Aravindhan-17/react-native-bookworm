const cron = require('cron')
const https = require('https')
const config = require('./config')

const jobs = new cron.CronJob('*/14 * * * *', function () {
    https.get(config?.apiUrl, (res) => {
        if (res.statusCode === 200) {
            console.log('GET request send successfully')
        } else {
            console.log('GET request failed:', res?.statusCode)
        }
    }).on('error', (e) => {
        console.log('Error while sending request:', e)
    })
})

module.exports = jobs