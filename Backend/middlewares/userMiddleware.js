const jwt = require('jsonwebtoken');
const { JWT_USER_SECRET } = require('../config/config');

function userMiddleware(req, res, next){
    const token = req.headers.token;
    
    const decoded = jwt.verify(token, JWT_USER_SECRET);
    
    if(decoded){
        req.userId = decoded.id;
        next()
    }else{
        res.status(403).json({
            msg: 'Invalid login credentials'
        })
    }
}

module.exports = {
    userMiddleware
}