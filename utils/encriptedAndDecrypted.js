const { hash, verify } = require('argon2');




const encrypt= async (value = null)=>{

    if (!value){
        return null;
    }
   try{
   return await hash(value);
   }catch(err){
      console.error('Error de incriptacion:', err);
    return null;
   }
};


const isOk = async (hashed = null, value = null)=>{

   if(!hashed || !value){
    return null;
   }
    try{
        console.log('verificando') 
   return await verify(hashed,value);
    }catch(err){
          console.error('Error de verificacion de valores encriptados:', err);
    return null;
    }


}


module.exports={
isOk,
encrypt
}