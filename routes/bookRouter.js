const express = require('express')
const { createPost, getBooks, deleteBook } = require('../controllers/bookController')

const bookRouter = express.Router()

bookRouter.get('/', getBooks)
bookRouter.post('/', createPost)
bookRouter.delete('/:id', deleteBook)



module.exports = bookRouter