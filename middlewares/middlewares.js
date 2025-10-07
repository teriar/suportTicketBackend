const { mailOrNickInUse } = require('./mail-or-nick-in-use');
const { validarCampos } = require('./validar-campos');
const {validateTokenMiddleware,validateTokenRefreshMiddleware } = require('./validate-token');



module.exports ={
mailOrNickInUse,
validarCampos,
validateTokenMiddleware,
validateTokenRefreshMiddleware
}