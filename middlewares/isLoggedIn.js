const jwt = require('jsonwebtoken');
const userModel = require('../models/user-model')

const isLoggedIn = async (req, res, next) => {
    if (!req.cookies.token) {
        req.flash("error", "You need to login first!")
        return res.redirect("/");
    }
    try {
        let userDetailsJWT = jwt.verify(req.cookies.token, process.env.JWT_KEY);
        let user = await userModel.findOne({ email: userDetailsJWT.email }).select('-password');
        if (!user) throw new err("Invalid User")
        req.user = user;

        next();
    } catch (err) {
        // res.send(501).send("JWT Token Invalid Or not found")
        req.flash("error", "Something Went Wrong!")
        return res.redirect("/");
    }
}

module.exports.isLoggedIn = isLoggedIn;

