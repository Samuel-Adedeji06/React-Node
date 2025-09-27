const express = require('express')

const app = express()
const ejs = require('ejs')

app.use(express.urlencoded({extended: true}))
app.set('view engine', 'ejs')


// app.get('/', (req, res) => {
//     res.send('Hello, World!')
// })


app.get('/', (req, res) => {
    console.log(__dirname+ '/overview.html')
    res.sendFile(__dirname+ '/overview.html')
})

app.get('/signup', (req, res) => {
    res.render('signup')
})

app.post('/register',(req, res) => {
    // console.log(req.body)
    // allCustomers.push(req.body)
    // res.send("You have registered successfully")
    res.redirect("/dashboard")
})
app.get("/dashboard", (req, res) => {
    res.render("dashboard")
})


const port = 5001
app.listen(port, (err)=> {
    if(err){
        console.log('error don occur, server cannot run')
    } else {
        console.log('server has started successfully')
    }
})