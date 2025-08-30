const express = require('express')
const router = express.Router()
const { isLoggedIn } = require('../middlewares/isLoggedIn')
const { registerUser, loginUser, logoutUser } = require('../controllers/authControler')

router.get("/", function (req, res) {
    res.send("Hey its working from routers folder")
})

router.post("/register", registerUser)

router.post("/login", loginUser)

router.get("/logout", logoutUser)

router.get("/profile", isLoggedIn, (req, res) => {
    res.render('cart', {
        product: {
            name: "Clinge Bag",
            quantity: 1,
            total: 1200,
            image: product.image // Buffer
        },
        breakdown: {
            totalMRP: 1920,
            discount: 0,
            platformFee: 20,
            shippingFee: 0,
            totalAmount: 1940
        }
    });
})





module.exports = router