import express from "express"
import authRoute from "../routes/user.js"
import messageRoute from "../routes/message.js"
import { connectDb } from "./db/index.js"
import cookieParser from "cookie-parser"
const app  = express()

app.use(cors({
    origin: "*",
    credentils: true
}))

app.use(express.json({
    limit: "15kb"
}))

app.use(cookieParser())


app.use("/api/user",userRoute)

app.use("api/message",messageRoute)

app.listen(5000,() => {
    console.log(`server is running on Port 5000`)
})

connectDb();