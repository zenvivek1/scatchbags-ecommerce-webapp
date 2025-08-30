const mongoose = require('mongoose')
const dbgr = require('debug')("development:mongoose")

const config = require('config')


mongoose
.connect(`${config.get("MONGODB_URL")}/scatchbagprojectdb`)
.then(function(){
    dbgr("MongoDB Connected");
})
.catch(function(err){
    dbgr(err);
})

module.exports = mongoose.connection;
