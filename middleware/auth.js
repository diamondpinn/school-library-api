const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Get token from the request header
    const token = req.header('x-auth-token');

    // 2. Check if no token exists
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied. Access restricted to Staff.' });
    }

    // 3. Verify the token
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Add the user (attendant) info to the request object
        req.user = decoded.user;
        
        // Move to the next function (the controller)
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid or has expired' });
    }
};