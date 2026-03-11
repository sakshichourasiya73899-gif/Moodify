let jwt = require("jsonwebtoken")
let redis = require("../config/cache")

async function identifyUser(req,res,next){
      console.log(req.cookies)
    let token = req.cookies.token
  
    if(!token){
        return res.status(401).json({
            message:"Token not found "
        }
        )
    }
     const isTokenBlacklisted = await redis.get(token)

    if (isTokenBlacklisted) {
        return res.status(401).json({
            message: "Invalid token"
        })
    }
  let decoded = null
  try{
    decoded= jwt.verify(token,process.env.JWT_SECRET)
  }
  catch(err){
    return res.status(401).json({
        message:"unauthorized user"
    })
  }
  console.log(decoded)
  req.user = decoded
  console.log(req.user)
  next()
}
module.exports = {identifyUser}
