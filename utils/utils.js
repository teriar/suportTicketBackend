const {createAssessment} =require('./captcha-verify')
const {googleVerify} =require('./gogle-verify')
const {isOk,encrypt} =require('./encriptedAndDecrypted')


module.exports ={

    createAssessment,
    googleVerify,
    isOk,
    encrypt
}