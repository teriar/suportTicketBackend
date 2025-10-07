const {DataTypes} = require('sequelize');
const sequelize = require('../database/config');


const Usuario = sequelize.define('Usuario',{

 id: {type: DataTypes.INTEGER,
     primaryKey:true,
      autoIncrement:true},
 uid:{type: DataTypes.STRING(200),
    primaryKey:true,
    allowNull:false
 },
 nick:{type: DataTypes.STRING(20),
    allowNull:true,
    unique: true
 },
 password:{type: DataTypes.STRING(250),
    allowNull:true
 },
 rol:{type: DataTypes.INTEGER,
   allowNull:false,
   defaultValue:1
 },
 status:{type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue: 1
 },
 mail:{type:DataTypes.STRING(250),
    allowNull:false
 },
 googleID:{type:DataTypes.STRING(250),
   allowNull :true,
 },
  fecha_ingreso: {
    type: DataTypes.DATEONLY,   
    allowNull: false,
    defaultValue: DataTypes.NOW 
  }
},{
    tableName:'TB_Usuarios',
    timestamps: true
  });

  module.exports = Usuario;