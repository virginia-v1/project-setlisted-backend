//Middleware that protects routes requiring a logged-in user.
// Reads the Auth header - verifies the JWT and attaches the user.id to the req userId
// it allows the route handlers to know who's making the request 

import jwt from 'jsonwebtoken';

function verifyToken (req, res, next) {
 try {
    if (
        req.headers.authorization &&
        req.headers.authorization.split(' ')[0] === 'Bearer' &&
        req.headers.authorization.split (' ')[1]
    ){
        const token = req.headers.authorization.split (' ')[1];
        const payload = jwt.verify (token, process.env.JWT_SECRET);
        req.userId = payload.id;
        next(); //if the token is valid it continues to the actual route, if not it give the 401 'no token error'
    } else {
        const error = new Error ('No token provided');
        error.status = 401;
        throw error;
    }
} catch (error) {
    error.status = error.status || 401;
    error.message = error.status === 401 && !error.message.includes ('token provided')
        ? 'Invalid token'
        : error.message;
    next(error); //passes to the centralized error hanler
 }
    
}

export default verifyToken;