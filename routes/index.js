const express = require('express')
const router = express()
const productModel = require('../models/product-model');
const userModel = require('../models/user-model');
const { isLoggedIn } = require('../middlewares/isLoggedIn')

router.get("/",(req,res)=>{
    let error = req.flash("error");
    let success = req.flash("success")
    res.render("index",{ error, success });
})

router.get("/shop", async (req, res) => {
    let sort = req.query.sort; // 'low' or 'high'
    let products;

    if(sort === "low") {
        products = await productModel.find().sort({ price: 1 }); // ascending
    } else if(sort === "high") {
        products = await productModel.find().sort({ price: -1 }); // descending
    } else {
        products = await productModel.find(); // default
    }

    res.render("shop", { products, success: req.flash("success"),sort});
});

router.get("/addtocart/:id",isLoggedIn ,async (req,res)=>{
    let user = await userModel.findOne({ email : req.user.email});
    user.cart.push(req.params.id);
    user.save();
    req.flash("success","Item Added to Cart Successfuly!");
    res.redirect('/shop');
})

router.get("/cart", isLoggedIn,async (req,res)=>{
    let user = await userModel.findOne({email : req.user.email}).populate('cart')
    const bill = 11
    res.render('cart',{ user })
    // console.log(user)
})

router.get("/profile", isLoggedIn,async (req,res)=>{
    let user = await userModel.findOne({email : req.user.email})
    res.render('profile',{ user })
})


module.exports = router