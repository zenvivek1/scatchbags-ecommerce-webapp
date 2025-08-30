const Joi = require('joi')
const userModel = require('../models/user-model')
const { generateToken } = require('../utils/generateToken');
const { bcryptPassword } = require('../utils/bcryptPassword');
const bcrypt = require('bcrypt')


const registrationSchema = Joi.object({
    fullname: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(20).required()
});

module.exports.registerUser = async (req, res) => {
    try {
        let { fullname, email, password } = req.body;  //taking from form in ejs

        // Validate before creation in db
        const { error, value } = registrationSchema.validate({ fullname, email, password });
        if (error) { return res.status(400).send("Fields Joi Validation Failed"); }
        //checking if user is already created - 
        let userAlready = await userModel.findOne({ email })
        if (userAlready) {
            req.flash("error", "User is already created!")
            return res.redirect("/");
        }
        //creating user
        let user = await userModel.create({
            fullname,
            email,
            password: await bcryptPassword(password) //utils fnc
        });
        //generating token
        // res.cookie("token", generateToken(user))
        // res.send(user)
        req.flash("success","Account Created Successfully! You Can Login Now.")
        res.redirect("/");

    } catch (err) {
        // console.error("Register Controller Error:", err.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

module.exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        let user = await userModel.findOne({ email });
        if (user) {
            let passcheck = await bcrypt.compare(password, user.password);
            if (passcheck) {
                res.cookie("token", generateToken(user))
                res.redirect("/shop")
            }
            else {
                req.flash("error", "Email or Password incorrect!")
                return res.redirect("/");
            }
        } else {
            req.flash("error", "Email or Password incorrect!")
            return res.redirect("/");
        }
    } catch (err) {
        req.flash("error", "Interal Server Error!")
        return res.redirect("/");
    }
}

module.exports.logoutUser = async (req, res) => {
    // res.cookie("token", "");
    res.clearCookie("token");
    res.redirect("/");
}