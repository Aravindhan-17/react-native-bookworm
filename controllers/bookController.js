const Book = require('../models/bookModel')
const cloudinary = require('../config/cloudinary')

const createPost = async (req, res) => {
    try {
        const { title, caption, rating, image } = req.body
        if (!image || !caption || !rating || !image)
            return res.status(400).json({ message: 'Please provide all fields' })

        const uploadResponse = await cloudinary.uploader.upload(image)
        const imageUrl = uploadResponse.secure_url

        const newBook = new Book({
            title,
            caption,
            rating,
            image: imageUrl,
            user: req.user._id
        })

        await newBook.save()
        res.status(201).json({ message: "Book created successfully" })

    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};


const getBooks = async (req, res) => {
    try {
        const page = req.query.page || 1
        const limit = req.query.limit || 10

        const skip = (page - 1) * limit

        const books = await Book.find({})
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .populate("user", "username profileImage")

        const totalBooks = await Book.countDocuments()

        res.send({ books, currentPage: page, totalBooks, totalPages: Math.ceil(totalBooks / limit) })

    } catch (error) {
        console.error("Error while getting books:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteBook = async (req, res) => {
    try {

        const book = await Book.findById(req.params.id)

        if (!book) return res.status(400).json({ message: "Book not found" })

        if (book.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Unauthorized" })
        }

        if (book.image && book.image.includes('cloudinary')) {
            try {
                const publicId = book.image.split('/').pop().split(".")[0];
                await cloudinary.uploader.destroy(publicId)
            } catch (deleteError) {
                console.log('Delete Error:', deleteError?.message)
            }
        }

        await book.deleteOne()

        res.josn({ message: "Book deleted successfully" })


    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};


module.exports = {
    createPost,
    getBooks,
    deleteBook
};
