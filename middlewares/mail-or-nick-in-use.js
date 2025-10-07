

const {Usuario} = require('../models/models');
const { Op } = require('sequelize');

const mailOrNickInUse= async (req,res, next) =>{


  const value = req.query.value;

  try{
const user =  await Usuario.findOne({
    attributes: ['mail','nick'],
    where: {
      [Op.or]: [
        { mail: value },
        { nick: value }
      ]
    }
  });

  if(user){
   
  return res.status(200).json({ status: true });

  }
  next();

  }catch(err){
     console.log(err);
    return res.status(200).json({ status: null });

  }
 

}


module.exports ={mailOrNickInUse}