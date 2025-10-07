const  { Router } = require('express');
const { check } = require('express-validator');
const {validarCaptcha} = require('../controllers/captcha');


const router = Router();


router.post('/',[
     
    
    check('token','se require token').not().isEmpty(),


], validarCaptcha);



module.exports = router
