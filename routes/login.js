const  { Router } = require('express');
const {validarCampos} = require('../middlewares/middlewares')
const {validateLogin} = require('../controllers/controllers')
const { check } = require('express-validator');
const router = Router();

router.post('/',[

    
    check('nick','nick no valido').isString(),
    check('password','se require password').not().isEmpty(),
    
], validateLogin);


module.exports = router;