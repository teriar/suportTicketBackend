const sequelize = require('../database/config');
const Usuario = require('../models/usuarios');

const Connection = async () => {
   try {
    await sequelize.authenticate();
    console.log('Conexión establecida con éxito.');

    await sequelize.sync();
    console.log('tb sincronizadas correctamente.');
  } catch (error) {
    console.error('error en la conexion o sincronizacion:', error);
  }
}



module.exports = Connection;

