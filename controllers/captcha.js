const { response, json } = require("express");
const { createAssessment }  = require('../utils/captcha-verify');



const validarCaptcha = async (req,res=response)=>{


    const {token} = req.body;

    if(!token){
     return res.status(400).json({
      ok: false,
      msg: 'Token no rescatado'
    });
    }

    const validate =  await createAssessment(token);

    if(!validate){

        return res.status(400).json({
      ok: false,
      msg: 'Token invalido'
    });
    }


     return res.status(200).json({
      ok: true,
      msg: validate
    });

}

module.exports ={
    validarCaptcha
}

