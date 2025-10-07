
const { Sequelize } = require('sequelize');


const sequelize = new Sequelize(process.env.SQLD, process.env.SQLU, process.env.SQLP, {
  host: process.env.SQLI,
  port:process.env.SQLPORT,
  dialect: 'mssql',
  dialectOptions: {
    options: {
      encrypt: false,
    }
  }
});


module.exports = sequelize;