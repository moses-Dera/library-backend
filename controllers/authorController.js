import Author from "../models/author.js";
 

const getAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        if (!authors || authors.length === 0) {
            return res.status(404).json({
                message: "No authors found"
            });
        }
        res.status(200).json({
            message: "Authors retrieved successfully",
            authors: authors
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error"
        })
        
    }
};

//get author by id

const getAuthorById = async (req, res) => {
    try {
        const { id } = req.params
        const author = await Author.findById(id)
        if (!author) {
            return res.status(404).json({
                message: "Author not found"
            })
        }
        res.status(200).json({
            message: "Author retrieved successfully",
            author: author
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Internal server error"
        })
    }
}
 //create new author

const postAuthor = async (req, res) => {
    try {
        let { fullName, bio, birthDate, email} = req.body
        if (!fullName || !bio || !birthDate || !email) {
            return res.status(400).json({
                message: "all fields are required"
            })
        }
        let author = await Author.create({
           fullName,
           bio,
           birthDate,
           email
        })
        res.status(200).json({
            message: "Author created successfully",
            author: author
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

//update author

const updateAuthor = async (req, res) => {
    try {
        const { id } = req.params
        const { fullName, bio, birthDate, email } = req.body
        const author = await Author.findByIdAndUpdate(id, {
            fullName,
            bio,
            birthDate,
            email
        }, { new: true })
        if (!author) {
            return res.status(404).json({
                message: "Author not found"
            })
        }
        res.status(200).json({
            message: "Author updated successfully",
            author: author
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Internal server error"
        })
    }
}


//delete by id
const deleteAuthor = async (req, res) => {
    try {
        let { id } = req.params;
        let author = await Author.findByIdAndDelete(id)
        if (!author) {
            return res.status(404).json({
                message: "Author not found"
            })
        }

        res.status(200).json({
            message: "Author deleted successfully",
            author: "author"
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Internal server error"
        })

    }
}

export{
    getAuthors,
    getAuthorById,
    postAuthor,
    updateAuthor,
    deleteAuthor
}
