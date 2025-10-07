const jwt = require('jsonwebtoken');

const secret = process.env.SECRET_KEY_TOKEN;
const secretRefresh = process.env.SECRET_KEY_REFRESH_TOKEN;
const toketCreate =  (payload = null)=>{

  if(!payload) return null;
  

  const userToken =  jwt.sign(
    payload,
    secret,
    {
        expiresIn: "5m"
    }
  );

  const refreshToken = jwt.sign(
    payload,
    secretRefresh,
    {
      expiresIn:"30m"
    }
  )
    return {
      userToken,
      refreshToken
    }
}



const verifyToken=(token)=>{

   try {
    return jwt.verify(token,secret);
   }catch{
    return null;
   }
}



const refreshToken =(tokenRefresh)=>{


  if(!tokenRefresh) return false;


  try {
    const decoded = jwt.verify(tokenRefresh,secretRefresh);

    if(decoded){
      const payload = {user :decoded.user, mail:decoded.mail}
      const tokens = toketCreate(payload);
     

      const response ={userToken:tokens.userToken,
              refreshToken:tokens.refreshToken}

      return response;
    }
      return null
  }catch(err){
       console.log(err);
        return null;
  }
}


module.exports= {toketCreate,verifyToken,refreshToken}