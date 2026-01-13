const jwt = require('jsonwebtoken');
const { JWT_OWNER_SECRET } = require('../config/config');

function ownerMiddleware(req, res, next){
    const token = req.headers.token;
    
    const decoded = jwt.verify(token, JWT_OWNER_SECRET);
    
    if(decoded){
        req.ownerId = decoded.id;
        next()
    }else{
        res.status(403).json({
            msg: 'Invalid login credentials'
        })
    }
}

module.exports = {
    ownerMiddleware
}