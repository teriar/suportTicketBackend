
const { register,registerWhitGoogle} = require('./register')
const { validateLogin} = require('./login')
const { validarCaptcha} = require('./captcha')

module.exports ={
register,
registerWhitGoogle,
validateLogin,
validarCaptcha
}