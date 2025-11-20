require("dotenv").config()
const express = require("express")
const app = express()
const PORT = process.env.PORT || 1000
const mongoose = require("mongoose")
const authRouter = require('./routes/authRouter')
const notfound = require('./utils/notfound')
const auth = require('./models/auth')


app.use(express.json())
app.use('/api/v1', auth, authRouter)
app.get('/', (req, res)=>{
    res.status(200).json({success: true, message: 'server is live'})
})

app.use(notfound)

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        app.listen(PORT, ()=>{
            console.log(`Server is running on port ${PORT}`);
        })
    } catch (error) {
        console.log(error);
        
    }
}

startServer()