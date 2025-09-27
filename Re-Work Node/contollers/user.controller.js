const fetchAboutPage = (req, res) => {
    res.send("I am about")
}
const displaySignUpPage = (req, res) => {
    res.render("signup")
}
const displayDashboard = (req, res) => {
    res.render("dashboard")
}


module.exports = {fetchAboutPage, displaySignUpPage, displayDashboard }