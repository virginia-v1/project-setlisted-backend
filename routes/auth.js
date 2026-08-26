// Auth routes : signup, login and token verification

import express from 'express';
const router = express.Router();
import User from '../models/user.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import verifyToken from '../middleware/auth.js';

//Sign up route - POST /api/auth/signup - creates a new user account with the hidden password

router.post('/signup', async (req, res, next) => {
    try {
        const {username, email, password} = req.body;

        //this stops the same email to create multiple accounts
        const existingUser = await User.findOne({ email});
        if (existingUser) {
            const error = new Error ('Email already exists');
            error.status = 400; //bad reaquest 
            throw error;
        }

        //makes the passwords hidden not allowing plain-text ones
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User ({username,email, password: hashedPassword});
        await newUser.save();

        res.status(201).json({message : 'User created'});
    } catch (error) {
        error.status = error.status || 500;
        next(error);
      }
});

//Login route - POST /api/auth/login - checks credentials and once verified, issues a JWT 

router.post('/login', async (req, res, next) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne ({email});
        if (!user) {
            const error = new Error ('Invalid email or password');
            error.status = 401; //Bad credentials
            throw error;
        }  

        //compares the password submitted with the stored hash 
        const isMatch = await bcrypt.compare (password, user.password);
        if (!isMatch) {
            const error = new Error ('Invalid email or password');
            error.status = 401;
            throw error;
        }

        //token only contains user's ID 
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {expiresIn: '1h' });
        res.status(200).json({token});
    } catch (error) {
        error.status = error.status || 500;
        next(error);
    }
});


//verify token route - GET /api/auth/verify - confrims that token is still valid and returns the user's info/data
//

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

export default router;

