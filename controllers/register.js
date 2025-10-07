const { response } = require("express");
const Usuarios = require('../models/usuarios');
const { Op } = require('sequelize');
const { v4: uuidv4 } = require('uuid');
const { googleVerify,encrypt } = require('../utils/utils')
const { toketCreate } = require('../functions/jwtFunctions')


const register = async (req, res = response) => {


  const { mail, nick, password } = req.body;

  const usuarioExiste = await Usuarios.findOne({
    where: {
      [Op.or]: [
        { mail: mail },
        { nick: nick }
      ]
    }
  });


  if (usuarioExiste) {
    return res.status(400).json({
      ok: false,
      msg: 'El correo o nick ya están en uso'
    });
  }





  try {
   

    const passEncrypt = await encrypt(password);
     const usuarioCreado =await Usuarios.create({
      uid: uuidv4(),
      mail,
      nick,
      password: passEncrypt
    });

    const data=   {

          user: usuarioCreado.rol,
          mail: usuarioCreado.mail
    }
    return send(res,data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      estado: false,
      msg: 'Error al crear el usuario'
    });
  }
}





const registerWhitGoogle = async (req, res = response) => {


  const { id_token } = req.body
  console.log(id_token);
  if (!id_token) {
    return res.status(401).json({
      estado: false,
      msg: 'Autenticacion fallida',
      tokens: null
    });
  }
  try {

    const { mail, sub } = await googleVerify(id_token)


    if (sub) {

      const usuarioExiste = await Usuarios.findOne({
        where: {
          [Op.or]: [
            { mail },
            { googleID: sub }
          ]
        }
      });


      const Finalusuario = usuarioExiste ?? await crearUsuario(mail, sub)

      if (Finalusuario) {


        const data = {
          rol: Finalusuario.rol,
          mail: Finalusuario.mail
        }


        return send(res, data);

      }

      err(res);

    }

  } catch (err) {
    console.log(err);
    err(res);
  }



}



const send = (res, data) => {
  const payload = { rol: data.rol, mail: data.mail };
  const tokens = toketCreate(payload);
  return res.status(200).json({
    estado: true,
    msg: 'Autenticación completa',
    tokens
  });
};


const err = (res) => {


  return res.status(500).json({
    estado: false,
    msg: 'Autenticacion fallida',
    tokens: null
  });


}

const crearUsuario = async (mail, sub) => {

  try {
    const uid = uuidv4();
    return await Usuarios.create({
      uid: uid,
      mail,
      nick: 'User_' + uid.slice(0, 8),
      password: null,
      googleID: sub

    });

  } catch (err) {
    console.log(err);
    return null;
  }
}






module.exports = {
  register,
  registerWhitGoogle,
  
}