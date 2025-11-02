const mongoose = require('mongoose')
const dbgr = require('debug')("development:mongoose")

const config = require('config')


mongoose
.connect(process.env.MONGO_URI)
.then(function(){
    dbgr("MongoDB Connected");
})
.catch(function(err){
    dbgr(err);
})

module.exports = mongoose.connection;


// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log("MongoDB Connected"))
// .catch(err => console.log(err));