const express = require ('express');
const router = express.Router();
const User = require('../models/user');
const jwt = require ('jsonwebtoken');
const bcrypt = require ('bcrypt.js');
const verifyToken = require ('../middleware/auth');

//Sign up route - POST

router.post('/signup', async (req, res, next) => {
    try {
        const {email, password} = req.body;
        const existingUser = await User.findOne({ email});
        if (existingUser) {
            const error = new Error ('Email already exists');
            error.status = 400; //bad reaquest 
            throw error;
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User ({email, password: hashedPassword});
        await newUser.save();
        res.status(201).json({message : 'User created'});
    } catch (error) {
        error.status = error.status || 500;
        next(error);
      }
});

//Login route - POST

router.post('/login', async (req, res, next) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne ({email});
        if (!user) {
            const error = new Error ('Invalid email or password');
            error.status = 401; //Bad credentials
            throw error;
        }  
        const isMatch = await bcrypt.compare (password, user.password);
        if (!isMatch) {
            const error = new Error ('Invalid email or password');
            error.status = 401;
            throw error;
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {expiresIn: '1h' });
        res.status(200).json({token});
    } catch (error) {
        error.status = error.status || 500;
        next(error);
    }
});


//verify token route - GET

router.get('/verify', verifyToken, async (req, res, next) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            const error = new Error ('User not found');
            error.status = 404; //Not found
            throw error;
        }
        res.status(200).json({user});
    } catch (error) {
        error.status = error.status|| 500;
        next(error);    
    }
});

module.exports = router;

