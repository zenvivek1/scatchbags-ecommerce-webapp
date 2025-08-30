const express = require('express')
const router = express.Router()
const ownersModel = require('../models/owners-model')


if (process.env.NODE_ENV === "development") {
    res.post("/createowner", async function (req, res) {

    })
}


router.get("/createproduct", function (req, res) {
    let success = req.flash("success")
    res.render("createProduct",{ success })
})



module.exports = router