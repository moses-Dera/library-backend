import e from "express";
import {
    getAllBooks,
    getBookById,
    postBook,
    updateBook,
    deleteBook,
    borrowBook,
    returnBook  
} from "../controllers/bookController.js"

const router = e.Router();

router.get("/",getAllBooks)
router.get("/:id",getBookById)
router.post("/",postBook)
router.put("/:id",updateBook)
router.delete("/:id",deleteBook)
router.put("/borrow/:id",borrowBook)
router.put("/return/:id",returnBook)

export default router;