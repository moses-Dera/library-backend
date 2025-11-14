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
        console.log(error)
        res.status(500).json({
            message:"internal server error"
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
        console.log(error)  
        res.status(500).json({
            message:"internal server error"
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
        res.status(200).json({
            message:"book created successfully",
            book:book
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"internal server error"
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
        console.log(error)
        res.status(500).json({
            message:"internal server error"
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
        console.log(error)
        res.status(500).json({
            message:"internal server error"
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
        console.log(error)
        res.status(500).json({
            message:"internal server error"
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
        console.log(error)
        res.status(500).json({
            message:"internal server error"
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