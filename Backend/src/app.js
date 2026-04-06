import express from "express"
import authRoute from "../routes/user.js"
import messageRoute from "../routes/message.js"
const app  = express()




app.use("/api/user",userRoute)

app.use("api/message",messageRoute)

app.listen(5000,() => {
    console.log(`server is running on Port 5000`)
})