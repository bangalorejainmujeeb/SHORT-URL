const { getUser } = require("../service/auth");

function checkForAuth(req, res, next) {
    req.user = null;

    const token = req.cookies.uid;

    if (!token) {
        return next();
    }

    try {
        const user = getUser(token);
        req.user = user;
    } catch (err) {
        console.log("Invalid token:", err.message);
        res.clearCookie("uid");   // Remove the bad cookie
    }

    next();
}

function restrictTo(roles = []) {
    return function (req, res, next) {
        if (!req.user) {
            return res.redirect("/login");
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).send("Unauthorized");
        }

        next();
    };
}

module.exports = {
    checkForAuth,
    restrictTo,
};