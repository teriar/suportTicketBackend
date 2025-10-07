
const {verifyToken,refreshToken} = require('../functions/jwtFunctions')

 const validateTokenMiddleware = (req, res, next) => {
 const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ status: false, msg: 'No existe token' });

  const token = authHeader.split(' ')[1]; 
  if (!token) return res.status(401).json({ status: false, msg: 'Token mal formado' });

  try {
   
      const isValid = verifyToken(token); 
    if (!isValid) throw new Error('Token invalido o expirado');
    next();
  } catch  {
    
    return res.status(401).json({ status: false, msg: 'Token invalido o expirado' });
  }
};


const validateTokenRefreshMiddleware=(req, res, next)=>{

 const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ status: false, msg: 'No existe token' });

  const token = authHeader.split(' ')[1]; 
  if (!token) return res.status(401).json({ status: false, msg: 'Token mal formado' });

  try {
   
      const tokens = refreshToken(token); 
     
  if (!tokens) return res.status(401).json({ status: false, msg: 'Token invalido o expirado' });

  req.tokens = tokens;
    next();
  } catch  {
    
    return res.status(401).json({ status: false, msg: 'Token invalido o expirado' });
  }

}

module.exports= {validateTokenMiddleware,validateTokenRefreshMiddleware}