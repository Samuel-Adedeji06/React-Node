const express = require("express")
const app = express()
const ejs = require('ejs')
const userRouter = require("./routes/user.route")



app.use(express.urlencoded({extended: true}))
app.use("/user", userRouter)
app.set('view engine', 'ejs')

app.get('/', (req, res) => {
    console.log(__dirname+ '/review.html')
    res.sendFile(__dirname+ '/review.html')
})



const Port = 5002

app.listen(Port, (err) => {
    if(err) {
        console.log('Error Occured')
    } else {
        console.log('Server Connected')
    }
})
