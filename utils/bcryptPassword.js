const bcrypt = require('bcrypt');

const bcryptPassword = async (password)=>{
    try{
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password,salt)
        return hash;
    }catch(err){
        throw new Error(`Bcrypt failed: ${err.message}`);
    }
}

// const bcryptverify = async (password)=>{
//     bcrypt.compare(password)
// }

module.exports.bcryptPassword = bcryptPassword;
// module.exports.bcryptverify = bcryptverify;



//Old way with callbacks - 

// bcrypt.genSalt(10,function(err,salt){
//     if(err) return res.send(err.message);
//     bcrypt.hash(password,salt,function(err,result){
//         if(err) return res.send(err.message);
//         return result;
//     })
// })