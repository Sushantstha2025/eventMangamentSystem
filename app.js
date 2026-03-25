const express = require("express")
const app = express()

const jwt = require("jsonwebtoken")
const path = require("path")
const cookieParser = require("cookie-parser")
const bcrypt = require("bcrypt")
const userModel = require("./models/user")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, "public")))

app.set("view engine", "ejs")

app.get("/", (req, res)=>{
    res.render("index")
})

app.get("/register", (req, res)=>{
    res.render("register")
})

app.post("/register", async (req, res)=>{
    let {username, name, age, email, password} = req.body
    let user = await userModel.findOne({email: email})
    if(!user){
        bcrypt.genSalt(10, function(err, salt){
            bcrypt.hash(password, salt, async function(err, hash){
                let user = await userModel.create({
                    username: username, 
                    name: name, 
                    age: age, 
                    email: email, 
                    password: hash
                })
                let token = jwt.sign({email: email, userId: user._id}, "shhhhhhhhh")
                res.cookie("token", token)
                res.redirect("/login")
            })
        })
    }
    else {
        return res.send("user already exists")
    }

})

app.get("/login", (req, res)=>{
    res.render("login")
})

app.post("/login", async (req, res)=>{
    let {email, password} = req.body
    let user = await userModel.findOne({email: email})

    if(user){
        bcrypt.compare(password, user.password, function(err, result){
            if(result){
                let token = jwt.sign({email: email, userId: user._id}, "shhhhhhhhh")
                res.cookie("token", token)
                res.status(200).redirect("/")
            }   
            else {
                res.send("invalid credentials")
            }
        })
    }
    else{
        res.status(500).send("User doesn't exist")
    }
})

app.get("/logout", (req, res)=>{
    res.cookie("token", "")
    res.redirect("/login")
})

function isLoggedIn(req, res, next){
    if(req.cookies.token === ""){
        res.redirect("/login")
    }
    else{
        let data = jwt.verify(req.cookies.token, "shhhhhhhhh")
        req.user = data
    }
    next()
}

app.listen(3000, function(){
    console.log("working")
})
