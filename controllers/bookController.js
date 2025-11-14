import Book from "../models/book.js";
//all books
const getAllBooks = async  (req, res) =>{
    try {
        const books = await Book.find()

        if(!books|| books.length == 0){
            return res.status(404).json({
                message:"no books found"
            })
        }
          res.status(200).json({
                message:"books found",
                books:books     
            })
    } catch (error) {
        console.error('Get books error:', error.message)
        res.status(500).json({
            message:"Failed to retrieve books"
        })
    }
}

//get book by id

const getBookById = async (req, res) =>{
    try {
        const {id} = req.params
        const book =  await Book.findById(id)
        if(!book){
            return res.status(404).json({
                message:"book not found"
            })
        }   
        res.status(200).json({
            message:"book found",
            book:book
        })
    } catch (error) {
        console.error('Get book error:', error.message)
        res.status(500).json({
            message:"Failed to retrieve book"
        })
    }
}

//post book

const postBook = async (req, res) =>{
    try {
        let {title, isbn, published_date, author_id} = req.body
        if(!title || !isbn || !published_date || !author_id){
            return res.status(400).json({
                message:"all fields are required"
            })
        }
        let book = await Book.create({
            title,
            isbn,
            published_date,
            author_id
        })
        res.status(201).json({
            message:"book created successfully",
            book:book
        })
        
    } catch (error) {
        console.error('Create book error:', error.message)
        res.status(500).json({
            message:"Failed to create book"
        })
    }
}    

//update book

const updateBook = async (req, res) =>{
    try {
        const {id} = req.params
        const {title, isbn, published_date, author_id} = req.body
        const book = await Book.findByIdAndUpdate(id,{
            title,
            isbn,
            published_date,
            author_id
        },{new:true})
        if(!book){
            return res.status(404).json({
                message:"book not found"
            })
        }
        res.status(200).json({
            message:"book updated successfully",
            book:book
        })
    } catch (error) {
        console.error('Update book error:', error.message)
        res.status(500).json({
            message:"Failed to update book"
        })
    }
}

const deleteBook = async (req, res) =>{
    try {
        let {id} = req.params;
        let book = await Book.findByIdAndDelete(id)
        if(!book){
            return res.status(404).json({
                message:"book not found"
            })
        }

        res.status(200).json({
            message:"book deleted successfully",
            book:"book"
        })

    } catch (error) {
        console.error('Delete book error:', error.message)
        res.status(500).json({
            message:"Failed to delete book"
        })
    }
}

//borrow a book

const borrowBook = async (req, res) =>{
    try {
        const {id} = req.params
        const book = await Book.findById(id)
        if(!book){
            return res.status(404).json({
                message:"book not found"
            })
        }
        if(book.borrowed){
            return res.status(400).json({
                message:"book already borrowed"
            })
        }
        book.borrowed = true
        await book.save()
        res.status(200).json({
            message:"book borrowed successfully",
            book:book
        })
    } catch (error) {
        console.error('Borrow book error:', error.message)
        res.status(500).json({
            message:"Failed to borrow book"
        })
    }
}


//return a borrowed book

const returnBook = async (req, res) =>{
    try {
        const {id} = req.params
        const book = await Book.findById(id)
        if(!book){
            return res.status(404).json({
                message:"book not found"
            })
        }
        if(!book.borrowed){
            return res.status(400).json({
                message:"book not borrowed"
            })
        }
        book.borrowed = false
        await book.save()
        res.status(200).json({
            message:"book returned successfully",
            book:book
        })
    } catch (error) {
        console.error('Return book error:', error.message)
        res.status(500).json({
            message:"Failed to return book"
        })
    }
}

export {
    getAllBooks,
    getBookById,
    postBook,
    updateBook,
    deleteBook,
    borrowBook,
    returnBook
}