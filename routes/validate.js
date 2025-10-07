const  { Router } = require('express');

const {validateTokenMiddleware,validateTokenRefreshMiddleware} = require('../middlewares/middlewares')
const router = Router();

router.get('/',validateTokenMiddleware, (req,res)=>{
 return res.status(200).json({ status: true });
});

router.get('/refresh',validateTokenRefreshMiddleware, (req,res)=>{
 return res.status(200).json({ status: true, tokens:req.tokens });
});

module.exports = router;