const { signupValidation, loginValidation } = require('../middleware/AuthValidation');
const {signup,login} = require('../controller/AuthController');
const router = require('express').Router();

router.post('/login', loginValidation, login);

router.post('/signup', signupValidation, signup);

module.exports = router;
