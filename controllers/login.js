const { response } = require("express");
const Usuarios = require('../models/usuarios');
const {isOk} = require('../utils/encriptedAndDecrypted');
const { toketCreate } = require('../functions/jwtFunctions')

 const validateLogin= async (req,res = response)=>{
    

 
   let {user,password} = req.body;

    

    try{ 
   const loggin = await findUserWhitNick(user) ?? await findUserWhitMail(user)
    
   if(!loggin){
    
    return res.status(401).json({
        
        estado: false,
        msg: 'Usuario o contraseña Incorrecta.',
        tokens: null
    })
   }

   
   if( await isOk(loggin.password,password)){
       

    

     const data = {
          user: loggin.rol,
          mail: loggin.mail
        }
return sendOK(res,data);

}

  return res.status(401).json({
        
        estado: false,
        msg: 'Usuario o contraseña Incorrecta.',
        tokens: null
    })

    }catch(err){
       console.log(err);
       return res.status(500);
    }
}









const findUserWhitNick = async(nick)=>{

  return  await Usuarios.findOne({
            where: {nick }
     })
      
}



const findUserWhitMail = async(mail)=>{

  return await   Usuarios.findOne({
            where: { mail}
     })
      
}

const sendOK = (res, data) => {
  const payload = { user: data.user, mail: data.mail };
  const tokens = toketCreate(payload);
  return res.status(200).json({
    estado: true,
    msg: 'Autenticación completa',
    tokens
  });
};



module.exports ={
    validateLogin
}