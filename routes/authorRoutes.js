import e from "express"

import {
    getAuthors,
    getAuthorById,
    postAuthor,
    updateAuthor,
    deleteAuthor
} from "../controllers/authorController.js"
import authorize from "../middleware/authenticate.js"

const router = e.Router()

router.get("/",getAuthors)
router.get("/:id", getAuthorById)
router.post("/",authorize(["admin", "librarian"]), postAuthor)
router.put("/:id",authorize(["admin", "librarian"]), updateAuthor)
router.delete("/:id",authorize(["admin"]), deleteAuthor) 

export default router