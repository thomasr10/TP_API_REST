const tokenUtils = require("../utils/generateToken");

function checkEmailAndPassword(req, res, next) {
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ message: "Veuillez saisir un email et un mot de passe" });
    }
    next();
};

function checkToken(req, res, next) {
    if (req.headers["x-access-token"] !== tokenUtils.accessToken) {
        return res.status(401).json({ message: "Vous ne pouvez pas effectuer l'action souhaitée." });
    }
    next();
};

module.exports = { checkEmailAndPassword, checkToken };