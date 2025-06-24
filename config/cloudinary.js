const cloudinary = require('cloudinary')
const { cloudinaryCloudName, cloudinaryApiKey, cloudinaryApiSecret } = require('./config')

cloudinary.v2.config({
    cloud_name: cloudinaryCloudName,
    api_key: cloudinaryApiKey,
    api_secret: cloudinaryApiSecret
})

module.exports = cloudinary