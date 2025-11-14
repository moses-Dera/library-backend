import e from "express"
const app = e()
import { config } from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import mongoose from "mongoose"
import bookRoutes from "./routes/bookRoutes.js"
import authorRoutes from "./routes/authorRoutes.js"
import userRoutes from "./routes/userRoutes.js"


config()
const port = process.env.PORT || 3600

app.use(cors({
    // origin:"https://localhost:5175",
    credentials:true
}))


app.use(e.json())
app.use(e.urlencoded({
    extended:true
}))
app.use(cookieParser())

mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        app.listen(port,()=>{
            console.log('mongodb connected successfully')
            console.log(`server is running on ${port}`)
        })
    })
    .catch((err)=>console.log("error connecting to mongodb",err))

app.use("/api/books",bookRoutes)
app.use("/api/authors", authorRoutes)
app.use("/api/users", userRoutes)
