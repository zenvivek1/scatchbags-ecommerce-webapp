const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')
const path = require('path')
const ownersRoute = require('./routes/ownersRoute')
const usersRoute = require('./routes/usersRoute')
const productsRoute = require('./routes/productsRoute')
const index = require('./routes/index')

const expressSession = require('express-session')
const flash = require('connect-flash')

const db = require('./config/mongoose-connection')
require('dotenv').config()

    app.use(cookieParser());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(express.static(path.join(__dirname, 'public')));
    app.set("views", path.join(__dirname, "views"));
    app.set('view engine', 'ejs');

app.use(expressSession({
    resave : false,
    saveUninitialized : false,
    secret : process.env.EXPRESS_SESSION_SECRET,
}))
app.use(flash());
app.set('view engine','ejs')

app.use("/",index)
app.use("/owners",ownersRoute)
app.use("/users",usersRoute)
app.use("/products",productsRoute)


app.listen(3006)