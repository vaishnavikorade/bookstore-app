// adminAuthMiddleware.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.header('Authorization'); // Bearer token
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // role check
        if (decoded.user.role !== 'admin') {
            return res.status(403).json({ msg: 'Access denied. You are not an admin.' });
        }

        req.user = decoded.user; // contains id, username, role
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid.' });
    }
};