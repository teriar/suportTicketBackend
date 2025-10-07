const  { Router } = require('express');
const { check } = require('express-validator');
const {register,registerWhitGoogle} = require('../controllers/controllers');
const {validarCampos,mailOrNickInUse} = require('../middlewares/middlewares')

const router = Router();


router.post('/',[
     
    check('mail','correo no valido').isEmail(),
    check('nick','nick no valido').isString(),
    check('password','se require password').not().isEmpty(),
    validarCampos

], register);


router.post('/google',[
     


], registerWhitGoogle)


router.get('/inUse',mailOrNickInUse,(req,res)=>{
 return res.status(200).json({ status: false })
});


module.exports = router
