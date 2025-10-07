const express = require('express');
const cors = require('cors');
const connection = require('../database/connection')

class Server{

    constructor(){
        this.app = express();
        this.port= process.env.PORT;
        this.paths ={
       
        register:'/api/register',
        captcha:'/api/captcha',
        validate:'/api/validate',
        login : '/api/login'
        }


      

    }

async ConectarSQL(){
   try {
        await connection();
        console.log('conexión a SQL establecida');
    } catch (error) {
        console.error('error conectando a SQL  :', error);
    }

}

middlewares(){
   
    this.app.use(cors());

     this.app.use((req, res, next) => {
        res.removeHeader("Cross-Origin-Opener-Policy");
        res.removeHeader("Cross-Origin-Embedder-Policy");
        next();
    });

   
    this.app.use(express.json())
  
    this.app.use(express.static('public'));

}

routes(){
    this.app.use(this.paths.register, require('../routes/register'));
    this.app.use(this.paths.captcha, require('../routes/captcha'));
    this.app.use(this.paths.validate, require('../routes/validate'));
    this.app.use(this.paths.login, require('../routes/login'));
}


listen() {
    this.app.listen(this.port,() =>{
        console.log('Servidor corriendo en puerto', process.env.PORT)
    });
}

    async init() {
        await this.ConectarSQL();
        this.middlewares();
        this.routes();
        this.listen();
    }


}

module.exports = Server